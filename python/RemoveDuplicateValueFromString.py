user_input = input("enter the string : ")
# Convert string to a list because strings in Python are immutable
word = list(user_input)

i = 0
while i < len(word):
    j = i + 1
    while j < len(word):
        if word[i] == word[j]:
            # word.pop(j) is the equivalent of word.splice(j, 1)
            word.pop(j)
            # We don't increment j here because the next 
            # character shifted into the current index
        else:
            j += 1
    i += 1

print("".join(word))