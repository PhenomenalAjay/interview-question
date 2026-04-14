num = int(input("Enter a number: "))

rem = 0
temp = 0

while(num>=1):
    rem = num%10
    temp = temp*10+rem
    num //=10
print(temp)  