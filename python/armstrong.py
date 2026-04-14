num = int(input("Enter a number: "))
length = len(str(num))
temp = 0
rem = 0
mem = num 

for i in range(length):
    rem = num%10
    temp += pow(rem,length)
    num //=10

if temp == mem:
    print(mem,"is an Armstrong number")
else:    
    print(mem,"is not an Armstrong number")