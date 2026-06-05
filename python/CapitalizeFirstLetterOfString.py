str_input = "hello world"
word = str_input.split(" ")
word1 = ""
word2 = ""
if len(word) >= 2:
    word1 = word[0][0].upper() + word[0][1:]
    word2 = word[1][0].upper() + word[1][1:]

print(word1 + " " + word2)
