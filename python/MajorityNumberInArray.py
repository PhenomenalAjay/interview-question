arr = [1,3,4,3,3]
num=0
count=0
for i in range(len(arr)):
        if count==0:
            num=arr[i]
            count=count+1
        elif num==arr[i]:
            count=count+1
        else:
            count=count-1

print(num)

             