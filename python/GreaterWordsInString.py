words = input("Enter two words: ").split(" ")
if len(words) >= 2:
    if len(words[0]) > len(words[1]):
        print(words[0] + " is greater than " + words[1])
    else:
        print(words[1] + " is greater than " + words[0])
else:
    print("Please enter two words.")