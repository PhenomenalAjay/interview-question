num = int(input("enter the number :"))
temp = 0

for i in range(1,num):
    if num%i==0:
        temp = temp + i 
if temp == num :
    print("perfect number")
else:
    print("not perfect number")