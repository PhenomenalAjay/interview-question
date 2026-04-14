num = int(input("Enter the number: "))
rem = 0 
temp = 0 

for i in range (num):
    rem = num%10
    temp += rem 
    num//=10
print(temp)    