num = int(input("enter the number :"))
rem = 0
temp = 0
mem = num 
while num>0:
    rem = num%10
    temp = temp*10 + rem 
    num//=10
if mem == temp:
    print("is palindrome")
else:
    print("is not palindrome")    