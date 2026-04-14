# Equivalent to Scanner obj = new Scanner(System.in)
num = int(input("Enter the number: "))

is_prime = False

# The loop starts at 2 and goes up to (but doesn't include) num
for i in range(2, num):
    if num % i == 0:
        is_prime = True
        break  # Efficiency: Stop checking once we find a divisor

if is_prime:
    print("is not prime")
else:
    print("is prime")

