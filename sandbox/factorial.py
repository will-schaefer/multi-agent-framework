import sys

def factorial(n):
    """Calculate the factorial of a non-negative integer n."""
    if n < 0:
        raise ValueError("Factorial is not defined for negative numbers.")
    if n == 0 or n == 1:
        return 1
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

if __name__ == "__main__":
    if len(sys.argv) > 1:
        try:
            num = int(sys.argv[1])
            print(f"Factorial of {num} is {factorial(num)}")
        except ValueError as e:
            print(f"Error: {e}")
    else:
        print("Usage: python factorial.py <number>")
