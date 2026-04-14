word = input('enter the word : ')

temp = ' ' 

for i in range (len(word)-1,-1,-1):
    temp = temp + word[i]
print(temp)