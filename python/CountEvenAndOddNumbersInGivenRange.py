num = int(input("enter the number :"))
evencount = 0
oddcount = 0

for i in range(1,num+1):
        if i%2==0:
            evencount += 1
        else:
            oddcount += 1

print("the even count :",evencount)
print("the odd count :",oddcount)