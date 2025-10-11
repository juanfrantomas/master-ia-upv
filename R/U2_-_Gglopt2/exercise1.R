library(MASS)
library(ggplot2)

Sitka

data(Sitka)


ggplot(Sitka, aes(x = Time, y = size, color=factor(treat))) +
  geom_point() +
  geom_label(aes(label=tree), hjust=0, vjust=0, size=3, show.legend = FALSE) +
  geom_smooth(method = "loess", color="green") +
  labs(title = "Sitka Spruce Growth Over Time",
       x = "Time (years)",
       y = "Size (cm)") +
  theme_minimal()

ggplot(Sitka, aes(x = size, size = 2, color=factor(treat))) +
  geom_density()

ggplot(Sitka, aes(x = size, fill=treat)) + geom_boxplot()

ggplot(Sitka, aes(x=Time, fill=treat)) + geom_bar()

ggplot(Sitka, aes(x = Time, fill = treat)) + geom_bar()

ggplot(Sitka, aes(x = size, y = Time, group = tree, color = treat)) +
  geom_line()

# Change line type based on treatment
ggplot(Sitka, aes(x = size, y = Time, group = tree, color = treat, linetype=treat)) +
  geom_line()


