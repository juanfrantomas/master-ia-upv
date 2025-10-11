# R para Ciencia de Datos

## Introducción a R

R es un lenguaje de programación y entorno de software libre para análisis estadístico y gráficos. Es ampliamente utilizado en ciencia de datos, investigación académica y análisis de datos.

### Instalación y primeros pasos

- Instalar R desde [cran.r-project.org](https://cran.r-project.org/).
- Instalar RStudio para una interfaz más amigable.
- Ejecutar comandos básicos:

```r
sqrt(9)  # Raíz cuadrada
x <- 5   # Asignación de variables
print(x) # Imprimir valor
```


### Conceptos básicos

- **typeof()**: Tipo de los elementos (e.g., "double", "character").
- **class()**: Clase del objeto para métodos orientados a objetos (e.g., "data.frame", "matrix").
- **length()**: Número de elementos en el objeto.
- **attributes()**: Devuelve o asigna los atributos de un objeto (como nombres, dimensiones, clase, etc.). Muy útil para inspeccionar estructuras complejas.
  - Ejemplo: `attributes(matrix(1:6, nrow=2))` devuelve la lista de atributos de la matriz (dimensiones, etc.).
  - Ejemplo: `attributes(df)` muestra los atributos de un data.frame, como names y row.names.
- **head()**: Muestra las primeras 6 filas de un objeto (vector, data.frame, matriz, etc.). Útil para inspeccionar rápidamente el inicio de los datos.
  - Ejemplo: `head(df)` muestra las primeras 6 filas del data.frame df.
- **tail()**: Muestra las últimas 6 filas de un objeto. Útil para ver el final de los datos.
  - Ejemplo: `tail(df)` muestra las últimas 6 filas del data.frame df.
- **c()**: Crear vector. Ejemplo: `vec <- c(1, 2, 3, 10, 100)`.
- **seq_len()**: Genera una secuencia de enteros desde 1 hasta el valor especificado. Es más seguro que `1:n` cuando n puede ser 0, ya que devuelve un vector entero de longitud 0 en ese caso (evita errores inesperados).
  - Ejemplo: `seq_len(5)` genera `1 2 3 4 5`.
  - Ejemplo seguro: `seq_len(length(vec))`.
- **rep()**: Repite valores para crear vectores. Permite repetir un valor o un vector varias veces, útil para generar datos de prueba o expandir secuencias.
  - Ejemplo: `rep(1, 5)` genera `1 1 1 1 1`.
  - Ejemplo: `rep(c(1,2), 3)` genera `1 2 1 2 1 2`.
  - Ejemplo: `rep(1:3, each = 2)` genera `1 1 2 2 3 3`.

## Tipos de Datos en R


### Vectores

Los vectores son la estructura de datos más básica en R. Todos los elementos deben ser del mismo tipo.

```r
# Crear un vector
vec <- c(1, 2, 3, 4, 5)
vec_char <- c("a", "b", "c")

# Crear una secuencia de 1 a n de forma segura
vec_seq <- seq_len(5)  # 1 2 3 4 5

# Repetir valores
rep(0, 4)         # 0 0 0 0
rep(c(1, 2), 3)   # 1 2 1 2 1 2
rep(1:3, each = 2) # 1 1 2 2 3 3

# Operaciones
vec + 1  # Suma 1 a cada elemento
vec * 2  # Multiplica por 2
sum(vec) # Suma total
mean(vec) # Media
```

### Matrices

Una matriz es un vector con atributo `dim`. R rellena las matrices por columnas por defecto.

```r
# Crear una matriz
mat <- matrix(c(1, 2, 3, 4, 5, 6), nrow = 2, ncol = 3)
# O con byrow = TRUE para rellenar por filas
mat_byrow <- matrix(c(1, 2, 3, 4, 5, 6), nrow = 2, byrow = TRUE)

# Operaciones
dim(mat)      # Dimensiones
nrow(mat)     # Número de filas
ncol(mat)     # Número de columnas
mat[1, 2]    # Acceder a elemento (fila, columna)
mat[1, ]     # Primera fila
mat[, 2]     # Segunda columna
t(mat)        # Transpuesta
mat %*% t(mat) # Producto matricial
```

### Arrays

Los arrays son generalizaciones de matrices a más dimensiones.

```r
# Crear un array 3D
arr <- array(1:24, dim = c(2, 3, 4))
dim(arr)  # Dimensiones
arr[1, 2, 3]  # Acceder a elemento
```

### Factores

Los factores representan variables categóricas con niveles fijos (levels), que son los valores únicos posibles. Los niveles determinan las categorías permitidas y su orden, útil para análisis estadísticos y gráficos.

```r
# Crear un factor
f <- factor(c("rojo", "verde", "azul", "rojo", "verde"))
levels(f)  # Niveles: "azul", "rojo", "verde" (orden alfabético por defecto)
table(f)   # Tabla de frecuencias, es decir, cuántas veces aparece cada nivel
summary(f) # Resumen

# Ejemplo de factor ordenado por niveles personalizados
f_ord <- factor(c("bajo", "medio", "alto", "medio", "bajo"),
                levels = c("bajo", "medio", "alto"), ordered = TRUE)


# Generar factores
gl(3, 4, labels = c("A", "B", "C"))  # 3 niveles, cada uno repetido 4 veces
```

### Data Frames

Los data frames son listas de vectores de igual longitud, similares a tablas.

```r
# Crear un data frame
df <- data.frame(
  nombre = c("Ana", "Luis", "Pedro"),
  edad = c(23, 35, 29),
  altura = c(1.65, 1.80, 1.75)
)

# Operaciones
str(df)       # Estructura
summary(df)   # Resumen
head(df)      # Primeras 6 filas
tail(df)      # Últimas 6 filas
df$nombre     # Acceder a columna
df[1, ]       # Primera fila
df[, 2]       # Segunda columna
df[df$edad > 30, ]  # Filtrar filas

# Selección con vector de enteros
# Si se usa un vector de enteros entre corchetes, se seleccionan las filas o columnas correspondientes (según la posición del vector):
# - df[c(1,3), ] selecciona las filas 1 y 3.
# - df[ , c(1,3)] selecciona las columnas 1 y 3.
# Si se usa un vector de enteros en la primera posición (antes de la coma), devuelve un data.frame con las filas indicadas.
# Si se usa en la segunda posición (después de la coma), devuelve un data.frame con las columnas indicadas.
# Si se selecciona una sola columna sin drop=FALSE, devuelve un vector; con drop=FALSE, siempre devuelve un data.frame.
# Ejemplo:
# df[c(2,3), c(1,3)]  # Filas 2 y 3, columnas 1 y 3
# df[2, 1]            # Elemento en fila 2, columna 1 (devuelve un valor atómico)
# df[2, 1, drop=FALSE] # Devuelve un data.frame de 1x1
#
# Si el vector de índices es más largo que el número de filas, R selecciona filas de forma cíclica según los valores de los índices (no recicla automáticamente, pero puedes repetir cualquier fila las veces que quieras). Por ejemplo, si idx tiene longitud 2201 y solo hay 24 filas, t_nonzero[idx, ] devolverá un data.frame de 2201 filas, repitiendo las filas según los valores de idx. Si idx contiene solo valores entre 1 y 24, no hay error. Si idx contiene algún valor fuera de ese rango, dará error "subscript out of bounds".
# Ejemplo:
# idx <- rep(1:24, 92)[1:2201]
# t_nonzero[idx, ]  # Devuelve un data.frame de 2201 filas, repitiendo filas según idx
```

### Listas

Las listas pueden contener elementos de diferentes tipos.

```r
# Crear una lista
mi_lista <- list(
  vector = c(1, 2, 3),
  matriz = matrix(1:4, 2, 2),
  texto = "Hola"
)

# Acceder a elementos
mi_lista$vector
mi_lista[[1]]  # Primer elemento
mi_lista[["matriz"]]  # Elemento por nombre

my_vector <- unlist(mi_lista)  # Convertir lista a vector (si es posible)
```

## Operaciones Básicas

### Aritméticas
```r
a <- c(1, 2, 3)
b <- c(4, 5, 6)
a + b   # Suma elemento a elemento
a * b   # Multiplicación elemento a elemento
a / b   # División
a ^ 2   # Potencia
```

### Lógicas
```r
a > 2   # Comparación
a == 2  # Igualdad
a & b   # AND
a | b   # OR
!a      # NOT
```

## Funciones Matemáticas y Estadísticas

```r
x <- c(1, 2, 3, 4, 5)

sum(x)      # Suma
prod(x)     # Producto
max(x)      # Máximo
min(x)      # Mínimo
mean(x)     # Media
median(x)   # Mediana
var(x)      # Varianza
sd(x)       # Desviación estándar
range(x)    # Rango
quantile(x) # Cuantiles
```

## Estadística

### Funciones Estadísticas Básicas

#### sum(x)
**Propósito**: Calcula la suma total de los elementos de un vector. Útil para totales acumulados, como ventas totales o gastos.

**Ejemplo real**: Suma de ventas diarias en una tienda.
```r
ventas <- c(100, 150, 200, 50, 300)
sum(ventas)  # Total: 800
```

#### prod(x)
**Propósito**: Calcula el producto de todos los elementos. Útil en cálculos de probabilidades conjuntas o factores de crecimiento.

**Ejemplo real**: Producto de tasas de crecimiento anual.
```r
tasas <- c(1.05, 1.03, 1.07)  # 5%, 3%, 7%
prod(tasas)  # Crecimiento total: ~1.157
```

#### max(x) y min(x)
**Propósito**: Encuentran el valor máximo y mínimo. Útiles para identificar extremos en datos, como temperaturas o precios.

**Ejemplo real**: Máxima y mínima temperatura semanal.
```r
temperaturas <- c(20, 25, 18, 30, 22)
max(temperaturas)  # 30
min(temperaturas)  # 18
```

#### mean(x)
**Propósito**: Calcula la media aritmética. Representa el promedio central de los datos.

**Ejemplo real**: Promedio de edades en una clase.
```r
edades <- c(18, 20, 19, 21, 22)
mean(edades)  # 20
```

#### median(x)
**Propósito**: Calcula la mediana, el valor central cuando los datos están ordenados. Menos sensible a valores extremos que la media.

**Ejemplo real**: Mediana de ingresos mensuales.
```r
ingresos <- c(1000, 1500, 2000, 2500, 10000)
median(ingresos)  # 2000 (no afectada por el outlier 10000)
```

#### var(x)
**Propósito**: Calcula la varianza, medida de dispersión alrededor de la media.

**Ejemplo real**: Varianza en alturas de estudiantes.
```r
alturas <- c(160, 165, 170, 175, 180)
var(alturas)  # ~62.5
```

#### sd(x)
**Propósito**: Calcula la desviación estándar, raíz cuadrada de la varianza. Indica cuánto varían los datos respecto a la media.

**Ejemplo real**: Desviación estándar de tiempos de respuesta.
```r
tiempos <- c(5, 6, 7, 8, 9)
sd(tiempos)  # ~1.58
```

#### range(x)
**Propósito**: Devuelve el mínimo y máximo como vector. Útil para ver el rango total de los datos.

**Ejemplo real**: Rango de precios de productos.
```r
precios <- c(10, 15, 20, 25, 30)
range(precios)  # 10 30
```

#### quantile(x)
**Propósito**: Calcula cuantiles (percentiles). Por defecto, cuartiles (25%, 50%, 75%).

**Ejemplo real**: Cuantiles de puntuaciones en un examen.
```r
puntuaciones <- c(50, 60, 70, 80, 90)
quantile(puntuaciones)  # 25%: 55, 50%: 70, 75%: 85
```

### Otras Funciones Estadísticas Útiles

#### cor(x, y)
**Propósito**: Calcula la correlación entre dos variables. Mide la relación lineal.

**Ejemplo real**: Correlación entre horas de estudio y calificaciones.
```r
horas <- c(2, 4, 6, 8, 10)
calificaciones <- c(60, 70, 80, 90, 95)
cor(horas, calificaciones)  # ~0.99 (alta correlación positiva)
```

#### cov(x, y)
**Propósito**: Calcula la covarianza entre dos variables. Indica dirección de la relación.

**Ejemplo real**: Covarianza entre inversión y ganancias.
```r
inversion <- c(1000, 2000, 3000)
ganancias <- c(500, 1200, 1800)
cov(inversion, ganancias)  # 400000
```

#### summary(x)
**Propósito**: Proporciona un resumen estadístico básico (mín, 1er cuartil, mediana, media, 3er cuartil, máx).

**Ejemplo real**: Resumen de datos de ventas.
```r
ventas <- c(100, 200, 150, 300, 250)
summary(ventas)
# Min. 1st Qu. Median Mean 3rd Qu. Max.
# 100   150     200    200   250     300
```

### Subsetting

```r
x <- c(10, 20, 30, 40, 50)
x[1]           # Primer elemento
x[c(1, 3, 5)]  # Elementos específicos
x[x > 25]      # Elementos que cumplen condición

# Para matrices
mat <- matrix(1:9, 3, 3)
mat[1, 2]  # Elemento específico
mat[1, ]   # Primera fila
mat[, 2]   # Segunda columna

# Para data frames con subset()
df <- data.frame(nombre = c("Ana", "Luis", "Pedro"), edad = c(23, 35, 29))
subset(df, edad > 25)  # Filtrar filas donde edad > 25
subset(df, nombre == "Ana")  # Filtrar por nombre
subset(df, edad > 25, select = nombre)  # Filtrar y seleccionar columna
```

### Aggregate

La función `aggregate()` agrupa datos y aplica una función a cada grupo, similar a GROUP BY en SQL.

```r
# Para data frames
df <- data.frame(
  grupo = c("A", "A", "B", "B", "C"),
  valor = c(10, 20, 30, 40, 50)
)

# Agrupar por 'grupo' y calcular la suma de 'valor'
aggregate(valor ~ grupo, data = df, FUN = sum)
# Resultado: grupo suma
#           A    30
#           B    70
#           C    50

# Múltiples funciones
aggregate(valor ~ grupo, data = df, FUN = function(x) c(suma = sum(x), media = mean(x)))

# Con múltiples variables
df2 <- data.frame(
  grupo = c("A", "A", "B", "B"),
  x = c(1, 2, 3, 4),
  y = c(5, 6, 7, 8)
)
aggregate(cbind(x, y) ~ grupo, data = df2, FUN = mean)
```

### Discretización con cut()

La función `cut()` divide una variable numérica continua en categorías o intervalos discretos.

```r
# Ejemplo básico: dividir edades en categorías
edades <- c(15, 25, 35, 45, 55, 65, 75)
categorias <- cut(edades, breaks = c(0, 18, 65, 100), labels = c("Joven", "Adulto", "Mayor"))
# Resultado: Joven, Adulto, Adulto, Adulto, Adulto, Mayor, Mayor

# Con intervalos automáticos
edades2 <- c(10, 20, 30, 40, 50, 60, 70)
categorias2 <- cut(edades2, breaks = 3, labels = c("Bajo", "Medio", "Alto"))
# Resultado: Bajo, Bajo, Medio, Medio, Alto, Alto, Alto

# Incluir extremos
categorias3 <- cut(edades, breaks = c(0, 18, 65, 100), include.lowest = TRUE, right = FALSE)
# right = FALSE hace intervalos [0,18), [18,65), etc.

# Para data frames
df <- data.frame(edad = edades, nombre = c("A", "B", "C", "D", "E", "F", "G"))
df$categoria <- cut(df$edad, breaks = c(0, 18, 65, 100), labels = c("Joven", "Adulto", "Mayor"))
```

### Concatenación con paste()

La función `paste()` combina strings o elementos de vectores en un solo string o vector de strings.

```r
# Ejemplo básico
paste("Hola", "Mundo")  # "Hola Mundo"

# Con separador personalizado
paste("Hola", "Mundo", sep = "-")  # "Hola-Mundo"

# Sin separador (paste0)
paste0("Hola", "Mundo")  # "HolaMundo"

# Con vectores
nombres <- c("Ana", "Luis", "Pedro")
edades <- c(23, 35, 29)
paste(nombres, "tiene", edades, "años")
# Resultado: "Ana tiene 23 años" "Luis tiene 35 años" "Pedro tiene 29 años"

# Colapsar en un solo string
paste(nombres, collapse = ", ")  # "Ana, Luis, Pedro"

# Para data frames
df <- data.frame(nombre = nombres, edad = edades)
df$descripcion <- paste(df$nombre, "tiene", df$edad, "años")
```

### Conversión de Tipos

```r
as.numeric("123")    # A numérico
as.character(123)    # A carácter
as.logical(1)        # A lógico
as.factor(c("a", "b")) # A factor
as.matrix(df)        # A matriz
as.data.frame(mat)   # A data frame
```

## Distribuciones y Números Aleatorios

### Semilla y Generación Aleatoria

```r
set.seed(123)  # Fijar semilla para reproducibilidad
rnorm(10, mean = 0, sd = 1)   # Normal
runif(10, min = 0, max = 1)   # Uniforme
rbinom(10, size = 1, prob = 0.5)  # Binomial
rpois(10, lambda = 2)         # Poisson
rexp(10, rate = 1)            # Exponencial
```

### Funciones de Distribución

Para cada distribución, hay funciones con prefijos:
- `d`: densidad de probabilidad
- `p`: función de distribución acumulada
- `q`: cuantiles
- `r`: generación aleatoria

Ejemplos:
```r
dnorm(0)      # Densidad normal en 0
pnorm(1.96)   # Probabilidad acumulada normal
qnorm(0.975)  # Cuantil 97.5% normal
rnorm(5)      # 5 números aleatorios normales
```

### Muestreo Aleatorio

```r
# sample: Muestreo aleatorio de elementos
sample(1:10, 5)  # Muestrea 5 números aleatorios de 1 a 10
sample(c("A", "B", "C"), 2, replace = TRUE)  # Con reemplazo
sample(letters, 10)  # Muestrea 10 letras aleatorias
```

## Valores Especiales

```r
NA    # Not Available (valor faltante)
NaN   # Not a Number (resultado indefinido)
Inf   # Infinito positivo
-Inf  # Infinito negativo
NULL  # Valor nulo

# Operaciones con valores especiales
5 + NA     # NA
5 + NaN    # NaN
5 + Inf    # Inf

# Funciones para detectar
is.na(NA)       # TRUE
is.nan(NaN)     # TRUE
is.infinite(Inf) # TRUE
is.null(NULL)   # TRUE

# Manejo de NA
sum(c(1, 2, NA), na.rm = TRUE)  # Ignorar NA
mean(c(1, 2, NA), na.rm = TRUE)
complete.cases(df)  # Filas sin NA
na.omit(df)         # Eliminar filas con NA
```

## Sorting y Ordenamiento

```r
x <- c(5, 2, 9, 1, 5, 6)
sort(x)          # Ordenar en orden ascendente (usando ASCII order)
sort(x, decreasing = TRUE)  # Ordenar en orden descendente
order(x)        # Índices que ordenarían el vector
x[order(x)]   # Vector ordenado usando order()
duplicated(x)  # Detectar valores duplicados
unique(x)     # Valores únicos
```


## Gráficos Básicos

R tiene capacidades gráficas integradas.

```r
# Datos de ejemplo
x <- 1:10
y <- x^2

# Gráfico de líneas
plot(x, y, type = "l", main = "Gráfico de Líneas")

# Histograma
hist(rnorm(100), main = "Histograma")

# Diagrama de dispersión
plot(x, y, main = "Diagrama de Dispersión")

# Gráfico de barras
barplot(table(factor(c("A", "B", "A", "C"))), main = "Gráfico de Barras")
```

## Lectura y Escritura de Datos

### Leer datos
```r
# Desde CSV
datos <- read.csv("archivo.csv", header = TRUE)

# Desde Excel (requiere paquete readxl)
# install.packages("readxl")
# library(readxl)
# datos <- read_excel("archivo.xlsx")

# Desde texto
datos <- read.table("archivo.txt", header = TRUE, sep = "\t")
```

### Escribir datos
```r
# A CSV
write.csv(df, "salida.csv", row.names = FALSE)

# A Excel
# library(writexl)
# write_xlsx(df, "salida.xlsx")
```

## Fechas y Tiempo

R tiene funciones integradas para trabajar con fechas y horas.

### Fechas del Sistema
```r
Sys.Date()  # Fecha actual del sistema
Sys.time()  # Fecha y hora actual del sistema
```


### Secuencias de Fechas
```r
# seq.Date: Crear secuencias de fechas
seq.Date(from = as.Date("2023-01-01"), to = as.Date("2023-01-10"), by = "day")
seq.Date(from = as.Date("2023-01-01"), by = "month", length.out = 12)  # 12 meses

# seq_len: Crear secuencia de enteros desde 1 hasta n
seq_len(4)  # 1 2 3 4
seq_len(length(c("a", "b", "c")))  # 1 2 3
```

### Operaciones con Fechas
```r
fecha <- as.Date("2023-05-15")
fecha + 7  # Suma días
difftime(as.Date("2023-05-20"), fecha)  # Diferencia en días
format(fecha, "%Y-%m-%d")  # Formatear fecha
```

### Medición de Tiempo de Ejecución
```r
# system.time: Mide el tiempo que tarda una operación
system.time({
  x <- rnorm(1000000)  # Generar 1 millón de números aleatorios
  mean(x)              # Calcular la media
})
# Resultado: Muestra tiempo de usuario, sistema y total

# Ejemplo con un bucle
system.time({
  suma <- 0
  for (i in 1:100000) {
    suma <- suma + i
  }
  print(suma)
})
```

### Estructuras de Control
```r
# If-else
if (x > 0) {
  print("Positivo")
} else {
  print("No positivo")
}

# For loop
for (i in 1:5) {
  print(i)
}

# While loop
i <- 1
while (i <= 5) {
  print(i)
  i <- i + 1
}

# repeat, break, next
i <- 1
repeat {
  if (i > 5) break
  print(i)
  i <- i + 1
}

for (i in 1:10) {
  if (i %% 2 == 0) next  # Saltar números pares
  print(i)
}

# return
mi_funcion <- function(x) {
  if (x < 0) return(NA) # Salir de la función
  return(sqrt(x))
}
```

### Funciones Personalizadas
```r
# Definir función
mi_funcion <- function(x, y) {
  resultado <- x + y
  return(resultado)
}

# Usar función
mi_funcion(3, 5)  # 8
```

### Lenguajes de Programación
#### funcionales vs imperativos vs declarativos
Los lenguajes de programación funcionales se centran en el uso de funciones y la aplicación de funciones a datos. Ejemplos incluyen R y JavaScript. En estos lenguajes, las funciones son ciudadanos de primera clase y se pueden pasar como argumentos, devolver como valores y almacenar en estructuras de datos.

Los lenguajes imperativos, como C, Java y Python, se centran en describir cómo se debe realizar una tarea mediante instrucciones secuenciales. En lugar de aplicar funciones a datos, se utilizan bucles y estructuras de control para manipular el estado del programa.

Los lenguajes declarativos, como SQL, permiten expresar la lógica de un cálculo sin describir su control de flujo. Por ejemplo, en lugar de decir "para cada elemento, haz esto", dices "aplica esta función a todos los elementos".

### Aplicar Funciones
Una **funcion de orden superior** aplica una función a elementos de una estructura de datos.
Solo lo permiten los lenguajes funcionales (R, JavaScript)
No lo permiten los lenguajes imperativos (C, Java, Python, etc).
```r
# apply: para matrices
mat <- matrix(1:9, 3, 3)
apply(mat, 1, sum)  # Suma por filas
apply(mat, 2, mean) # Media por columnas

# lapply: para listas
lista <- list(a = 1:3, b = 4:6)
lapply(lista, sum)

# sapply: simplificado
sapply(lista, sum)

# vapply: para arrays
vapply(lista, sum, numeric(1))  # Especificar tipo de retorno

which(c(0, 3, 5, 0, 2) > 0)  # Índices de elementos que cumplen condición

myvector <- c(3.5, 7.8, 4.2, 2.5)
myvector + 1  # Suma 1 a cada elemento
myvector < 5  # Elementos menores que 5
# TRUE FALSE TRUE TRUE
sum(myvector < 5)  # Cuenta cuántos son TRUE
myvector[myvector < 5]  # Filtra elementos menores que 5
# 3.5 4.2 2.5
which(myvector < 5)  # Índices de elementos menores que 5
# 1 3 4

myvec <- myvector
# Incrementa en 1 los elementos menores que 5
myvec[which(myvec < 5)] <- myvec[myvec < 5] + 1

# Shorter
# ifelse(condición, valor_si_verdadero, valor_si_falso)
ifelse (myvector < 5, myvector + 1, myvector)
```

## Paquetes y Librerías

### Instalación y Carga
```r
# Instalar paquete
install.packages("dplyr")

# Cargar paquete
library(dplyr)

# O usar ::
dplyr::filter(df, edad > 30)
```

### Paquetes para Ciencia de Datos General (Tidyverse)
El Tidyverse es una colección de paquetes para manipulación y visualización de datos.
```r
install.packages("tidyverse")  # Instala todo el tidyverse
library(tidyverse)

# Paquetes clave:
# - dplyr: Manipulación de datos (filter, mutate, summarise)
# - tidyr: Limpieza de datos (pivot_longer, pivot_wider)
# - ggplot2: Gráficos avanzados
# - readr: Lectura de datos (read_csv)
# - stringr: Manipulación de strings
# - lubridate: Fechas y tiempos
```

### Paquetes para Psicología
```r
install.packages(c("psych", "lavaan", "semTools", "ggplot2"))

# - psych: Análisis psicológico (escalas, fiabilidad, correlaciones)
# - lavaan: Modelado de ecuaciones estructurales (SEM)
# - semTools: Herramientas adicionales para SEM
# - ggplot2: Visualización de datos psicológicos

# Ejemplo básico con psych
library(psych)
data <- data.frame(x = rnorm(100), y = rnorm(100))
describe(data)  # Estadísticas descriptivas
```

### Paquetes para Aprendizaje Automático (Machine Learning)
```r
install.packages(c("caret", "randomForest", "xgboost", "glmnet", "e1071"))

# - caret: Entrenamiento y evaluación de modelos
# - randomForest: Bosques aleatorios
# - xgboost: Gradient boosting
# - glmnet: Regresión regularizada (Lasso, Ridge)
# - e1071: SVM y otros algoritmos

# Ejemplo con caret
library(caret)
data(iris)
model <- train(Species ~ ., data = iris, method = "rf")  # Random Forest
```

### Paquetes para Análisis Empresarial (Business Analytics)
```r
install.packages(c("dplyr", "tidyr", "lubridate", "shiny", "rmarkdown", "forecast"))

# - dplyr/tidyr: Manipulación de datos empresariales
# - lubridate: Análisis de series temporales
# - shiny: Dashboards interactivos
# - rmarkdown: Reportes y presentaciones
# - forecast: Pronósticos y series temporales

# Ejemplo con forecast
library(forecast)
ts_data <- ts(rnorm(100), frequency = 12)
fit <- auto.arima(ts_data)
forecast(fit, h = 10)  # Pronóstico
```

### Otros Paquetes Útiles
- **data.table**: Manipulación rápida de grandes datasets.
- **purrr**: Programación funcional.
- **httr**: APIs web.
- **DBI**: Conexión a bases de datos.

Recuerda instalar paquetes solo cuando los necesites y usar `library()` para cargarlos en cada sesión.

## Preguntas y Conceptos Clave

### ¿Por qué no puedo acceder al [0,0]?
En R, los índices empiezan en 1, no en 0 como en algunos otros lenguajes.

### ¿Qué significa que R rellena las matrices por columnas?
Cuando creas una matriz sin especificar `byrow = TRUE`, R coloca los valores en el orden: primera columna completa, luego segunda, etc.

### Conceptos a Entender Bien
#### Single type
- **Vector**: Estructura unidimensional de elementos del mismo tipo. (1 dimensión)
- **Matriz**: Estructura bidimensional (vector con atributo dim). (2 dimensiones)
- **Array**: Generalización de matriz a múltiples dimensiones. (3 o más dimensiones)

- **Factor**: Para variables categóricas.

#### Mixed type
- **Lista**: Colección de objetos de cualquier tipo. (1 dimensión)
- **Data Frame**: Tabla de datos con columnas de tipos posiblemente diferentes. (2 dimensiones)

#### Other
- **Secuencia**: Serie de números generados con `seq()` o `:`.
- **Tabla de contingencia**: Tabla que muestra frecuencias de combinaciones de variables categóricas.
  - Ejemplo:
    ```r
    # Supón que tienes dos variables categóricas
    sexo <- c("M", "F", "M", "F", "F", "M")
    grupo <- c("A", "A", "B", "B", "A", "B")
    # Tabla de contingencia
    table(sexo, grupo)
    #      grupo
    # sexo  A B
    #    F 2 1
    #    M 1 2
    ```
- **Tabla de proporciones**: Tabla de contingencia normalizada.
  - Ejemplo:
    ```r
    # Usando el mismo ejemplo anterior
    prop.table(table(sexo, grupo))
    #      grupo
    # sexo     A     B
    #    F 0.333 0.167
    #    M 0.167 0.333
    ```

### Consejos Adicionales
- Usa `?` o `help()` para obtener ayuda sobre funciones: `?mean`
- `str()` es útil para inspeccionar la estructura de objetos.
- `summary()` proporciona resúmenes estadísticos.
- Para análisis de datos avanzado, considera paquetes como `dplyr`, `tidyr`, `ggplot2`.
- Practica con datasets integrados: `iris`, `mtcars`, `airquality`.
