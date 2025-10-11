titanic <- read.csv('titanic.csv', header=TRUE, sep=',')
head(titanic)
t <- subset(titanic, select=-X)

head(t)

summary(t)

plot(t)


# Which variables are quantitative and which variables are categorical?
# Quantitative: Class and Freq
# Categorical: Sex, Age and Survived


# Convert class column in number, Crew=4, 1st=3, 2nd=2, 3rd=1
t$Class <- as.character(t$Class)
t$Class[t$Class == "Crew"] <- 4
t$Class[t$Class == "1st"] <- 3
t$Class[t$Class == "2nd"] <- 2
t$Class[t$Class == "3rd"] <- 1
t$Class <- as.numeric(t$Class)

sum(t$Freq)

# Create passengers
t_nonzero <- t[!is.na(t$Freq) & t$Freq > 0, , drop = FALSE]

idx <- rep(seq_len(nrow(t_nonzero)), times = t_nonzero$Freq)

idx
t_nonzero
class(idx); class(t_nonzero)
length(idx); nrow(t_nonzero)

allPassengers <- t_nonzero[idx, ]

allPassengers$Freq <- NULL
