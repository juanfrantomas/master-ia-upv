fl <- read.csv("forklifts.csv")

# Remove the first column
fl <- fl[,-1]

fl$FechaMatriculacion <- as.Date(fl$FechaMatriculacion)

nombreForkliftsNuevas <- c("Forklift A", "Forklift B")
fechaMatriculacionNuevas <- c("1990-0801", "1995-05-15")
horasUsoNuevas <- c(5000, 10000)

newDataFrame <- data.frame(
  Nombre = nombreForkliftsNuevas,
  FechaMatriculacion = as.Date(fechaMatriculacionNuevas, format = "%d-%m-%Y"),
  HorasTotales = horasUsoNuevas
)

allDataFrame <- rbind(fl, newDataFrame)

# Sort by FechaMatriculacion
allDataFrame <- allDataFrame[order(allDataFrame$FechaMatriculacion), ]

cor(allDataFrame$HorasTotales, as.numeric(allDataFrame$FechaMatriculacion), use = "complete.obs")
