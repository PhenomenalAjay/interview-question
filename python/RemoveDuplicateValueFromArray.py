arr = [2,2,43,45,6]

length = len(arr)

for i in range(length):
    for j in range (i+1,length):
        if arr[i] == arr[j]:
            for k in range(j,length-1):
                arr[k] = arr[k+1]
            length = length - 1
            j = j-1
print("array after removing duplicate value is :")
for i in range(length):
    print(arr[i]," ")   