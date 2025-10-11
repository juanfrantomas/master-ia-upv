import os
import shutil

# --- Configuración ---
BASE = "."

# Orígenes (ajusta si cambian)
EJER_SOURCES = [
    os.path.join(BASE, "2025-PythonparaCienciadeDatos", "Ejercicios"),
    os.path.join(BASE, "Ejercicios"),
]
PRES_SOURCES = [
    os.path.join(BASE, "2025-PythonparaCienciadeDatos", "Presentaciones"),
    os.path.join(BASE, "Presentaciones"),
]

# Destinos fusionados (se crean nuevos para no pisar)
EJER_DEST = os.path.join(BASE, "Ejercicios_merged")
PRES_DEST = os.path.join(BASE, "Presentaciones_merged")

# Ignorar carpetas/archivos de sistema o temporales (ajustable)
IGNORE_DIRS = {"__pycache__", "__MACOSX", ".git"}
IGNORE_FILES = {".DS_Store", "Thumbs.db", "desktop.ini"}


def ensure_dir(path):
    os.makedirs(path, exist_ok=True)


def should_skip_dir(dirname):
    return dirname in IGNORE_DIRS


def should_skip_file(filename):
    return filename in IGNORE_FILES


def merge_trees(sources, dest):
    ensure_dir(dest)
    actions = {"copied": 0, "replaced_by_bigger": 0, "skipped_smaller_or_equal": 0, "dirs_created": 0}

    for src in sources:
        if not os.path.isdir(src):
            continue  # si un origen no existe, lo saltamos
        for root, dirnames, filenames in os.walk(src):
            # Filtrar directorios ignorados in-place (evita descender)
            dirnames[:] = [d for d in dirnames if not should_skip_dir(d)]

            # Crear la ruta relativa respecto al origen
            rel_root = os.path.relpath(root, src)
            dest_root = os.path.join(dest, rel_root) if rel_root != "." else dest

            # Asegurar la carpeta destino correspondiente
            if not os.path.isdir(dest_root):
                ensure_dir(dest_root)
                actions["dirs_created"] += 1

            for fname in filenames:
                if should_skip_file(fname):
                    continue
                src_path = os.path.join(root, fname)
                # Ruta destino respeta la MISMA estructura de carpetas
                dest_path = os.path.join(dest_root, fname)

                # Si en destino existe una carpeta con ese nombre (raro), lo saltamos
                if os.path.isdir(dest_path):
                    continue

                if os.path.exists(dest_path):
                    # Comparar por tamaño y quedarse con el más pesado
                    src_size = os.path.getsize(src_path)
                    dest_size = os.path.getsize(dest_path)
                    if src_size > dest_size:
                        shutil.copy2(src_path, dest_path)
                        actions["replaced_by_bigger"] += 1
                    else:
                        actions["skipped_smaller_or_equal"] += 1
                else:
                    shutil.copy2(src_path, dest_path)
                    actions["copied"] += 1

    return actions


if __name__ == "__main__":
    ejer_stats = merge_trees(EJER_SOURCES, EJER_DEST)
    pres_stats = merge_trees(PRES_SOURCES, PRES_DEST)

    print("✅ Fusión completada.")
    print("Ejercicios ->", EJER_DEST, ejer_stats)
    print("Presentaciones ->", PRES_DEST, pres_stats)
