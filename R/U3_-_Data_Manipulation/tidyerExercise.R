library(tidyr)

table3

head(table3)

table3_separated <- table3 |>  separate(rate, into = c("cases", "population"), sep = "/", convert = TRUE)

head(table3_separated)

table3_united <- table3_separated |>  unite(col = "country_year", country, year, sep = "/")