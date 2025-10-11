mydata <- read.table("../data1.txt", header=F, sep="")
n <- nrow(mydata)
colnames(mydata) <- c("height", "shoesize", "gender", "population")
colnames(mydata)
mydata$height
table(mydata$gender); table(mydata$population)

# Without subset: mydata[mydata$gender == "male",]
mydata.male<-subset(mydata, gender=="male")

#mydata$height <- mydata$height / 100

#for (i in 1:nrow(mydata)) {
#  mydata$height[i] <- mydata$height[i] / 100
#}

mydata$height <- unlist(lapply(mydata$height, function(x) x / 100))