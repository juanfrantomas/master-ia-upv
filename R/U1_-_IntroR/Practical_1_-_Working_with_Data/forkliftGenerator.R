# Generar datos simulados para carretillas elevadoras (forklifts)

# Cantidad de filas
n <- 50  

# Nombres ficticios de las máquinas
nombres <- paste0("Forklift_", sprintf("%03d", 1:n))

# Fechas de matriculación aleatorias entre 2010 y 2023
set.seed(123) # Para reproducibilidad
fechas <- sample(seq(as.Date("2010-01-01"), as.Date("2023-12-31"), by="day"), n, replace = TRUE)

# Horas totales de uso (entre 100 y 20,000 horas)
horas <- sample(100:20000, n, replace = TRUE)

# Crear el data frame
forklifts <- data.frame(
  Nombre = nombres,
  FechaMatriculacion = fechas,
  HorasTotales = horas
)

# Guardar en un CSV
write.csv(forklifts, "forklifts.csv")

# Mostrar las primeras filas
head(forklifts)
