word = input("Enter a string: ")
vowels = ['a', 'e', 'i', 'o', 'u']

count = 0 

for i in range(len(word)):
    if word[i]==vowels[0] or word[i]==vowels[1] or word[i]==vowels[2] or word[i]==vowels[3] or word[i]==vowels[4]:
        count += 1

print("the number of vowels in the given string is :",count)