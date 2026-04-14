a = int(input("enter the first number :"))
b = int(input("enter the second number :"))
c = int(input("enter the third number :"))

if a>b :
    if a>c:
        print(a,"is greater")
    elif c>a:
        print(c,"is greater")       
    else:
        print(a,"is equal to ",c)
elif b>c:
    if b>a:
        print(b,"is greater")
    elif a>b:
        print(a,"is greater")       
    else:
        print(b,"is equal to ",a)
elif c>a:
    if c>b:
        print(c,"is greater")
    elif b>c:
        print(b,"is greater")       
    else:
        print(c,"is equal to ",b)
else:
    print(" all are equal ")                        
