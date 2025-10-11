# Documentación de Paquetes Clave en R

Esta documentación cubre las funciones más utilizadas de los paquetes clave del tidyverse y lubridate. Cada sección incluye una explicación breve y ejemplos prácticos usando el pipe moderno `|>`. Todos los ejemplos asumen que los paquetes están cargados.

## dplyr — Manipulación de Datos

dplyr es esencial para manipular data frames de manera eficiente.

### filter()
Filtra filas que cumplen una o más condiciones.

```r
library(dplyr)

# Ejemplo: filtrar personas mayores de 30 años
df |> filter(edad > 30)
```

### mutate()
Crea o transforma columnas existentes. Puedes usar el argumento `.by` para agrupar temporalmente sin necesidad de `group_by()`.

```r
# Ejemplo: añadir una columna de edad en años
df |> mutate(edad_años = edad / 365)

# Ejemplo: calcular promedio por grupo usando .by
df |> mutate(avg_final = mean(edad, na.rm = TRUE), .by = genero)
```

### summarise()
Resume datos, a menudo usado con group_by() para calcular estadísticas por grupo.

```r
# Ejemplo: calcular la media de edad por género
df |> group_by(genero) |> summarise(media_edad = mean(edad, na.rm = TRUE))
```

### rename()
Renombra columnas de manera individual.

```r
# Ejemplo: renombrar 'edad' a 'edad_años'
df |> rename(edad_años = edad)
```

### rename_with()
Renombra columnas usando una función.

```r
# Ejemplo: convertir nombres a mayúsculas
df |> rename_with(toupper)
```

### select()
Selecciona columnas específicas.

```r
# Ejemplo: seleccionar solo nombre y edad
df |> select(nombre, edad)
```

### arrange()
Ordena filas por una o más columnas.

```r
# Ejemplo: ordenar por edad descendente
df |> arrange(desc(edad))
```

### group_by()
Agrupa datos para operaciones posteriores.

```r
# Ejemplo: agrupar por género
df |> group_by(genero)
```

### left_join()
Une dos data frames conservando todas las filas del izquierdo.

```r
# Ejemplo: unir df con otro_df por id
df |> left_join(otro_df, by = "id")
```

### relocate()
Reordena columnas en un data frame, moviendo las especificadas a una nueva posición.

```r
# Ejemplo: mover 'edad' al inicio
df |> relocate(edad)
```

### min_rank()
Asigna rangos mínimos a valores, manejando empates correctamente.

```r
# Ejemplo: ranking de edades
df |> mutate(ranking = min_rank(edad))
```

### log()
Calcula el logaritmo natural de valores numéricos.

```r
# Ejemplo: logaritmo de valores
df |> mutate(log_valor = log(valor))
```

### cut()
Divide un vector numérico en intervalos y crea factores.

```r
# Ejemplo: categorizar edades en grupos
df |> mutate(grupo_edad = cut(edad, breaks = c(0, 18, 65, Inf), labels = c("joven", "adulto", "mayor")))
```

### scale()
Estandariza variables numéricas (centra y escala).

```r
# Ejemplo: escalar valores numéricos
df |> mutate(escalado = scale(valor))
```

### cumsum()
Calcula la suma acumulativa de un vector.

```r
# Ejemplo: suma acumulativa de valores
df |> mutate(suma_acum = cumsum(valor))
```

### rowMeans()
Calcula la media de cada fila en un data frame numérico.

```r
# Ejemplo: media por fila
df |> mutate(media_fila = rowMeans(select(df, where(is.numeric))))
```

### rowSums()
Calcula la suma de cada fila en un data frame numérico.

```r
# Ejemplo: suma por fila
df |> mutate(suma_fila = rowSums(select(df, where(is.numeric))))
```

## tidyr — Limpieza de Datos

tidyr ayuda a reorganizar datos entre formatos wide y long.

### pivot_longer()
Convierte datos de formato wide a long.

```r
library(tidyr)

# Ejemplo: convertir columnas de años en filas
wide_df <- data.frame(id = 1:2, a_2020 = c(10, 20), a_2021 = c(15, 25))
wide_df |> pivot_longer(cols = starts_with("a_"), names_to = "año", values_to = "valor")
```

### pivot_wider()
Convierte datos de formato long a wide.

```r
# Ejemplo: convertir filas de años en columnas
long_df <- data.frame(id = c(1, 1, 2, 2), año = c("2020", "2021", "2020", "2021"), valor = c(10, 15, 20, 25))
long_df |> pivot_wider(names_from = año, values_from = valor)
```

### separate()
Divide una columna en varias basadas en un separador.

```r
# Ejemplo: dividir 'fecha' en año, mes, día
df |> separate(fecha, into = c("año", "mes", "día"), sep = "-")
```

### unite()
Combina varias columnas en una sola.

```r
# Ejemplo: combinar año, mes, día en fecha
df |> unite(fecha, año, mes, día, sep = "-")
```

### drop_na()
Elimina filas con valores NA.

```r
# Ejemplo: eliminar filas con NA en edad
df |> drop_na(edad)
```

## ggplot2 — Gráficos Avanzados

ggplot2 crea visualizaciones basadas en la gramática de gráficos.

### ggplot() + geom_point()
Crea un gráfico de dispersión.

```r
library(ggplot2)

# Ejemplo: gráfico de dispersión de peso vs mpg
mtcars |> ggplot(aes(x = wt, y = mpg)) + geom_point()
```

### ggplot() + geom_bar()
Crea un gráfico de barras.

```r
# Ejemplo: barras de conteo por cilindros
mtcars |> ggplot(aes(x = factor(cyl))) + geom_bar()
```

### geom_histogram()
Crea un histograma.

```r
# Ejemplo: histograma de longitud de sépalo
iris |> ggplot(aes(x = Sepal.Length)) + geom_histogram(bins = 20)
```

### geom_line()
Crea un gráfico de líneas.

```r
# Ejemplo: línea de tiempo
df |> ggplot(aes(x = fecha, y = valor)) + geom_line()
```

### geom_boxplot()
Crea un diagrama de caja.

```r
# Ejemplo: boxplot por categoría
df |> ggplot(aes(x = categoria, y = valor)) + geom_boxplot()
```

### facet_wrap()
Divide el gráfico en subgráficos por una variable.

```r
# Ejemplo: facetas por género
df |> ggplot(aes(x = edad, y = peso)) + geom_point() + facet_wrap(~ genero)
```

### labs()
Añade etiquetas al gráfico.

```r
# Ejemplo: añadir título y etiquetas
p <- df |> ggplot(aes(x = x, y = y)) + geom_point()
p + labs(title = "Mi Gráfico", x = "Eje X", y = "Eje Y")
```

### theme()
Personaliza el tema del gráfico.

```r
# Ejemplo: usar tema minimalista
p + theme_minimal()
```

## readr — Lectura de Datos

readr lee archivos de texto de manera rápida y robusta.

### read_csv()
Lee archivos CSV.

```r
library(readr)

# Ejemplo: leer un archivo CSV
df <- read_csv("datos.csv")
```

### read_tsv()
Lee archivos TSV (tab-separated values).

```r
# Ejemplo: leer un archivo TSV
df <- read_tsv("datos.tsv")
```

### write_csv()
Escribe un data frame a un archivo CSV.

```r
# Ejemplo: escribir a CSV
write_csv(df, "salida.csv")
```

## stringr — Manipulación de Strings

stringr proporciona funciones consistentes para trabajar con texto.

### str_detect()
Detecta si un patrón aparece en un string.

```r
library(stringr)

# Ejemplo: detectar si contiene "hola"
texts <- c("hola mundo", "adiós")
texts |> str_detect("hola")
```

### str_replace()
Reemplaza la primera ocurrencia de un patrón.

```r
# Ejemplo: reemplazar "-" por "/"
dates <- c("2020-01-01", "2021-02-02")
dates |> str_replace("-", "/")
```

### str_extract()
Extrae la primera coincidencia de un patrón.

```r
# Ejemplo: extraer números
strings <- c("abc123", "def456")
strings |> str_extract("\\d+")
```

### str_split()
Divide un string en partes basadas en un patrón.

```r
# Ejemplo: dividir por coma
texts <- c("a,b,c", "d,e,f")
texts |> str_split(",")
```

### str_trim()
Elimina espacios en blanco al inicio y final.

```r
# Ejemplo: limpiar espacios
texts <- c("  hola  ", " mundo ")
texts |> str_trim()
```

### str_length()
Devuelve la longitud de cada string.

```r
# Ejemplo: contar caracteres
texts <- c("hola", "mundo")
texts |> str_length()
```

## lubridate — Fechas y Tiempos

lubridate simplifica el trabajo con fechas y tiempos.

### ymd()
Parsea strings a fechas en formato año-mes-día.

```r
library(lubridate)

# Ejemplo: convertir strings a fechas
fechas <- c("2023-01-01", "2023-02-15")
fechas |> ymd()
```

### floor_date()
Redondea fechas hacia abajo a la unidad especificada.

```r
# Ejemplo: redondear al inicio del mes
fechas |> ymd() |> floor_date("month")
```

### interval()
Crea intervalos de tiempo entre dos fechas.

```r
# Ejemplo: calcular intervalo entre fechas
inicio <- ymd("2023-01-01")
fin <- ymd("2023-02-01")
interval(inicio, fin)
```

### dmy()
Parsea strings a fechas en formato día-mes-año.

```r
# Ejemplo: convertir fechas en formato DD/MM/YYYY
fechas <- c("01/01/2023", "15/02/2023")
fechas |> dmy()
```

### ymd_hms()
Parsea strings a fechas con hora, minuto y segundo.

```r
# Ejemplo: convertir con tiempo
fechas <- c("2023-01-01 12:30:45", "2023-02-15 14:20:30")
fechas |> ymd_hms()
```

### ceiling_date()
Redondea fechas hacia arriba a la unidad especificada.

```r
# Ejemplo: redondear al final del mes
fechas |> ymd() |> ceiling_date("month")
```

### with_tz()
Cambia la zona horaria de una fecha sin cambiar el instante.

```r
# Ejemplo: cambiar a UTC
fecha <- ymd_hms("2023-01-01 12:00:00", tz = "America/New_York")
fecha |> with_tz("UTC")
```
