num = int(input("enter the number :"))

temp = 1 

for i in range(1,num+1):
    if num==0 :
        print("the factorial should not be zero")
    elif num>=0:
        temp = temp *i
print("the factorial of the given number is :",temp)