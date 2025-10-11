set.seed(123) # reproducibilidad

# Posibles categorías
proveedores <- c("EcoPlast SA", "ReciclaPlus", "GreenCycle", "PlasticZero")
tipos_plastico <- c("PET", "HDPE", "PVC", "LDPE", "PP", "PS")

# Generar dataframe
entrada_material <- data.frame(
  fecha = seq.Date(Sys.Date() - 29, Sys.Date(), by = "day"),
  proveedor = sample(proveedores, 30, replace = TRUE),
  tipo_plastico = sample(tipos_plastico, 30, replace = TRUE),
  peso_kg = round(runif(30, 500, 5000), 0),
  costo_eur = round(runif(30, 200, 2000), 2)
)

head(entrada_material)


turnos <- c("Mañana", "Tarde")

produccion <- data.frame(
  fecha = seq.Date(Sys.Date() - 29, Sys.Date(), by = "day"),
  turno = sample(turnos, 30, replace = TRUE),
  maquina_id = sample(paste0("M", 1:5), 30, replace = TRUE),
  input_kg = round(runif(30, 1000, 5000), 0),
  output_kg = round(runif(30, 800, 4800), 0),
  energia_kwh = round(runif(30, 200, 1000), 1),
  tiempo_parada_min = round(runif(30, 0, 120), 0)
)

head(produccion)

clientes <- c("PlasticsEuropa", "EcoGreen Ltd", "Reciclamas", "CircularTech")
productos <- c("Granulado", "Escamas")

logistica_salida <- data.frame(
  fecha = seq.Date(Sys.Date() - 29, Sys.Date(), by = "day"),
  cliente = sample(clientes, 30, replace = TRUE),
  tipo_producto = sample(productos, 30, replace = TRUE),
  cantidad_kg = round(runif(30, 500, 4000), 0),
  precio_eur = round(runif(30, 800, 7000), 2),
  transporte = sample(c("Propio", "Externo"), 30, replace = TRUE)
)

head(logistica_salida)

tipos_plastico <- c("PET", "HDPE", "PVC", "LDPE", "PP", "PS")

control_calidad <- data.frame(
  fecha = seq.Date(Sys.Date() - 29, Sys.Date(), by = "day"),
  lote_id = paste0("L", sprintf("%03d", 1:30)),
  tipo_plastico = sample(tipos_plastico, 30, replace = TRUE),
  humedad_pct = round(runif(30, 0.1, 2.0), 2),
  pureza_pct = round(runif(30, 85, 100), 1)
)

# Añadimos aprobado según pureza
control_calidad$aprobado <- ifelse(control_calidad$pureza_pct >= 95, "Sí", "No")

head(control_calidad)

set.seed(123)

sostenibilidad <- data.frame(
  fecha = seq.Date(Sys.Date() - 29, Sys.Date(), by = "day"),
  co2_ev_kg = round(runif(30, 500, 5000), 0),      # CO₂ evitado en kg
  energia_kwh = round(runif(30, 100, 1500), 1),   # consumo energético
  agua_litros = round(runif(30, 2000, 20000), 0)  # ahorro de agua
)

head(sostenibilidad)