library(ggplot2)

ggplot(Sitka, aes(x = Time, y = size, group=tree, color=treat) ) +
  geom_line() + scale_color_manual(values=c("orange", "purple")) +
  scale_x_continuous(breaks=c(150, 180, 210, 240), labels=c("5", "6", "7", "8")) +
  labs(x = "Time (months)")

ggplot(Sitka, aes(x = Time, y=size, group=tree, color=treat)) +
  geom_line() + scale_color_manual(values=c("orange", "purple")) +
  scale_x_continuous(breaks=c(150, 180, 210, 240), labels=c("5", "6", "7", "8")) +
  labs(x = "Time (months)") +
  facet_wrap(~treat)


ggplot(Sitka, aes(x = Time, y=size, group=tree, color=treat)) +
  geom_line() + scale_color_manual(values=c("orange", "purple")) +
  scale_x_continuous(breaks=c(150, 180, 210, 240), labels=c("5", "6", "7", "8")) +
  labs(x = "Time (months)") +
  facet_wrap(~tree)
