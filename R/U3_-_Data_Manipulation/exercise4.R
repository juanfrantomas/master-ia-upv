library(stringr)
library(tidyverse)
library(Hmisc)
library(readr)



dex3 <- read_csv('U3_excercise_1.csv')

students <- filter(dex3, id <= 3 & id >= 1)

head(students)

dex3 |> mutate( total_pts = sum(math, science), .by=id ) |> 
  relocate(total_pts, .after=id)


