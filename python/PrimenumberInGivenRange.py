count = int(input("enter the number: "))
for i in range(2,count+1):
	num = i
	isPrime = True
	for j in range(2,num):
		if num%j==0:
			isPrime=False
			break
	if isPrime:
  		 print(num,end=" ")