a <- read.csv('airquality.csv')

twoRows <- head(a, 2)

# How many observations (rows) are in this data frame? 
nrow(a)

# Value of Ozone in the 40th row
a[40, "Ozone"]

# Value of Ozone and Temp in the 40th row
a[40, c("Ozone", "Temp")]

# Mean Ozone column of this data frame and exclude NA values from the calculation
mean(a$Ozone, na.rm = TRUE)

subsetTest <- subset(a , Ozone > 31 & Temp > 90, select = c(Ozone, Temp, Solar.R))
mean(subsetTest$Solar.R, na.rm = TRUE)
# The Solar.R mean is 212.8

#a$OzoneC <- paste0("bin", cut(airquality$Ozone, breaks = 5, labels = FALSE))

# Create a new factor variable OzoneC with 5 levels based on the Ozone variable
OzoneC <- cut(a$Ozone, breaks = 5, labels = paste0("bin", 1:5))
OzoneC <- as.character(OzoneC)
OzoneC[is.na(a$Ozone)] <- "binNA"
OzoneC <- factor(OzoneC, levels = c(paste0("bin", 1:5), "binNA"))
a$OzoneC <- OzoneC

plot(a$Ozone)
plot(a$OzoneC)
# Show only OzoneC equal to "binNA"
subset(a, OzoneC == "binNA")

breaksQ <- quantile(a$Solar.R, probs = seq(0, 1, length.out=5), na.rm = TRUE)
cutSolarR <- cut(a$Solar.R, breaks = breaksQ, labels = paste0("bin", 1:4))
cutSolarR <- as.character(cutSolarR)
cutSolarR[is.na(a$Solar.R)] <- "binNA"
cutSolarR <- factor(cutSolarR, levels = c("binNA", paste0("bin", 1:4)))
a$SolarRC <- cutSolarR

plot(a$Solar.R)
plot(a$SolarRC)

# Dates

a$Date <- as.Date(paste(2024, a$Month, a$Day, sep = "-"))
head(a$Date)

start_date <- as.Date("2024-05-01")

# Calculate days passed since start_date
a$DaysPassed <- as.numeric(a$Date - start_date)

# Are there redundant variables in this data frame?
cor(a$Temp, a$Solar.R, use = "complete.obs")
cov(a$Temp, a$Solar.R, use = "complete.obs")

cor(a$Ozone, a$Solar.R, use = "complete.obs")
cor(a$Ozone, a$Temp, use = "complete.obs")
cor(a$Ozone, a$Wind, use = "complete.obs")
cor(a$Temp, a$Wind, use = "complete.obs")
cor(a$Solar.R, a$Wind, use = "complete.obs")
cor(a$Solar.R, a$Temp, use = "complete.obs")

library(dplyr)
library(caret)

M <- cor(a[, c("Ozone", "Solar.R", "Wind", "Temp")], use = "complete.obs")

# This return the indices of the columns to remove to reduce pair-wise correlations
highlyCorrelated <- findCorrelation(M, cutoff = 0.65)

names(a)[highlyCorrelated]

# Create a simple random sampling of 50 examples
set.seed(123)
s <- sample(1:nrow(a), 50)
s
aSample <- a[s, ]
nrow(aSample)