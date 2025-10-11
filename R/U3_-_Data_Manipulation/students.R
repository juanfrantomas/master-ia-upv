students <- read.csv('U3_student_data.csv')

dex1 <- read.csv('U3_excercise_1.csv')

library(tidyverse)
library(Hmisc)
library(readr)
library(tidyr)
dex2 <- read_csv('U3_excercise_1.csv')

describe(dex2)

plot(describe(dex2), which = "categorical")
plot(describe(dex2), which = "continuous") 

unique(dex2$sex)

dex2$sex[dex2$sex=="ffemale"] <- "female"

