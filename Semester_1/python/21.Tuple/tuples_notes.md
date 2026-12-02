# 4.5 Tuples in Python

## 1. What Is a Tuple?

A **tuple** is a built-in Python data type used to store multiple values
in one variable.

-   A tuple can store values of different data types.
-   Tuples are ordered, so each element has a fixed position (index).
-   Tuples allow duplicate values.
-   Tuples are **immutable**, which means we cannot change, add, or
    remove elements after creating a tuple.

### Example

``` python
student = ("Aarav", 20, 85.5, "Python")

print(student)
# ('Aarav', 20, 85.5, 'Python')
```

Here, one tuple stores a string, an integer, a float, and another
string.

## 2. Creating Tuples

We usually create a tuple by placing values inside parentheses `()` and
separating them with commas.

### Example 1: Tuple with multiple values

``` python
numbers = (10, 20, 30, 40)
print(numbers)
```

### Example 2: Tuple with different data types

``` python
details = ("Saurabh", 28, 6.0, True)
print(details)
```

### Example 3: Empty tuple

``` python
empty_tuple = ()
print(empty_tuple)
```

### Example 4: Tuple with one element

A tuple with one element must have a comma after that element.

``` python
single = (10,)
print(type(single))  # <class 'tuple'>
```

Without the comma, Python treats the value as an ordinary integer inside
parentheses.

``` python
not_a_tuple = (10)
print(type(not_a_tuple))  # <class 'int'>
```

### Example 5: Creating a tuple without parentheses

Parentheses are optional in many tuple assignments. The commas make it a
tuple.

``` python
colors = "red", "green", "blue"
print(colors)
# ('red', 'green', 'blue')
```

## 3. Accessing Tuple Elements

Tuples are ordered. Each element has an index.

-   Positive indexing starts at `0` from the left.
-   Negative indexing starts at `-1` from the right.

``` python
fruits = ("apple", "banana", "mango", "orange")

print(fruits[0])   # apple
print(fruits[1])   # banana
print(fruits[3])   # orange

print(fruits[-1])  # orange
print(fruits[-2])  # mango
```

### Accessing an element using an invalid index

If the index does not exist, Python raises an `IndexError`.

``` python
numbers = (10, 20, 30)

# print(numbers[5])  # IndexError
```

### Tuple slicing

Slicing gets a portion of a tuple. The stop index is not included.

Syntax:

``` python
tuple_name[start:stop:step]
```

Example:

``` python
numbers = (10, 20, 30, 40, 50, 60)

print(numbers[1:4])   # (20, 30, 40)
print(numbers[:3])    # (10, 20, 30)
print(numbers[2:])    # (30, 40, 50, 60)
print(numbers[::2])   # (10, 30, 50)
print(numbers[::-1])  # (60, 50, 40, 30, 20, 10)
```

## 4. Tuple Operations

Python supports several operations on tuples.

### 4.1 Concatenation (`+`)

The `+` operator joins two tuples and creates a new tuple.

``` python
first = (10, 20)
second = (30, 40)

result = first + second
print(result)
# (10, 20, 30, 40)
```

It does not change either original tuple.

### 4.2 Repetition (`*`)

The `*` operator repeats the elements of a tuple.

``` python
numbers = (1, 2)

result = numbers * 3
print(result)
# (1, 2, 1, 2, 1, 2)
```

### 4.3 Membership (`in` and `not in`)

Use `in` to check whether an element exists in a tuple. Use `not in` to
check whether it does not exist.

``` python
fruits = ("apple", "banana", "mango")

print("banana" in fruits)      # True
print("grapes" not in fruits)  # True
```

### 4.4 Length (`len()`)

The `len()` function returns the number of elements in a tuple.

``` python
numbers = (10, 20, 30, 40)

print(len(numbers))  # 4
```

### 4.5 Looping through a tuple

A `for` loop can visit each element in order.

``` python
fruits = ("apple", "banana", "mango")

for fruit in fruits:
    print(fruit)
```

### 4.6 Useful built-in functions

For tuples containing numbers, these functions can be useful:

``` python
marks = (70, 80, 90, 100)

print(min(marks))  # 70
print(max(marks))  # 100
print(sum(marks))  # 340
```

### 4.7 Tuple methods

Tuples have two main built-in methods:

**`count()`** returns how many times a value appears.

``` python
numbers = (10, 20, 10, 30, 10)

print(numbers.count(10))  # 3
```

**`index()`** returns the index of the first occurrence of a value.

``` python
fruits = ("apple", "banana", "mango", "banana")

print(fruits.index("banana"))  # 1
```

If the value is not present, `index()` raises a `ValueError`.

## 5. Immutability

**Immutability** means that the elements of a tuple cannot be changed
after the tuple is created.

### Example: Trying to update an element

``` python
numbers = (10, 20, 30)

# numbers[1] = 100
# TypeError: 'tuple' object does not support item assignment
```

The assignment fails because tuples do not support changing an element.

### Can we add or remove tuple elements?

No. Tuples do not support item assignment, `append()`, or `remove()`.

``` python
numbers = (10, 20, 30)

# numbers.append(40)  # AttributeError
# numbers.remove(20)  # AttributeError
```

### How can we create an updated tuple?

We can create a new tuple using concatenation.

``` python
numbers = (10, 20, 30)

numbers = numbers + (40,)

print(numbers)
# (10, 20, 30, 40)
```

This does not modify the old tuple. It creates a new tuple and assigns
it to the variable.

### Important note: A tuple can contain a mutable object

Tuple immutability means the tuple's element references cannot be
reassigned. If an element is a mutable object, such as a list, that
object's contents may still change.

``` python
data = (10, [20, 30], 40)

data[1].append(50)

print(data)
# (10, [20, 30, 50], 40)
```

The list inside the tuple changed, but the tuple's elements were not
replaced.

## 6. Tuple Unpacking

**Tuple unpacking** means assigning the elements of a tuple to separate
variables in one statement.

### Example 1: Basic unpacking

``` python
student = ("Aarav", 20, 85)

name, age, marks = student

print(name)   # Aarav
print(age)    # 20
print(marks)  # 85
```

Python assigns each tuple element to the matching variable from left to
right.

### Example 2: Unpacking with numbers

``` python
coordinates = (10, 20)

x, y = coordinates

print("X:", x)
print("Y:", y)
```

### Example 3: Number of variables must match

Normally, the number of variables on the left must match the number of
tuple elements.

``` python
numbers = (10, 20, 30)

# a, b = numbers
# ValueError: too many values to unpack
```

### Example 4: Using the asterisk (`*`) to collect remaining values

The starred variable collects the remaining elements into a list.

``` python
numbers = (10, 20, 30, 40, 50)

first, *middle, last = numbers

print(first)   # 10
print(middle)  # [20, 30, 40]
print(last)    # 50
```

### Example 5: Swapping variables

Python can swap two variables using tuple unpacking.

``` python
a = 10
b = 20

a, b = b, a

print(a)  # 20
print(b)  # 10
```

## 7. Tuple vs List

  Feature               Tuple            List
  --------------------- ---------------- ----------------
  Syntax                `(10, 20, 30)`   `[10, 20, 30]`
  Ordered               Yes              Yes
  Allows duplicates     Yes              Yes
  Mutable               No               Yes
  Can update elements   No               Yes
  Can append elements   No               Yes
  Can remove elements   No               Yes

**When should we use a tuple?**

Use a tuple when the group of values should stay fixed, such as:

-   RGB color values: `(255, 0, 0)`
-   Coordinates: `(10, 20)`
-   Days of the week
-   A fixed record such as `(name, age, city)`

Use a list when you need to add, remove, or update elements.

## 8. Quick Revision

-   A tuple stores multiple values in one variable.
-   Tuples are ordered and allow duplicate values.
-   Tuples are usually created using parentheses `()`.
-   A single-element tuple needs a trailing comma: `(10,)`.
-   Use indexes to access tuple elements.
-   Slicing returns a portion of a tuple.
-   `+` joins tuples; `*` repeats tuple elements.
-   `in` and `not in` check membership.
-   `len()`, `min()`, `max()`, and `sum()` are useful built-in
    functions.
-   `count()` and `index()` are tuple methods.
-   Tuples are immutable: their elements cannot be reassigned.
-   Tuple unpacking assigns elements to separate variables.

## 9. Practice Questions

1.  Create a tuple containing five numbers and print it.
2.  Create a tuple containing your name, age, and city. Print each value
    using indexing.
3.  Create a tuple of six fruits. Print the first, third, and last
    elements.
4.  Create a tuple of numbers from 1 to 10. Print the elements from
    index 2 to index 6 using slicing.
5.  Reverse a tuple using slicing.
6.  Join two tuples using the `+` operator.
7.  Repeat a tuple three times using the `*` operator.
8.  Check whether the number `50` exists in a given tuple.
9.  Count how many times the number `10` appears in a tuple.
10. Find the smallest, largest, and total of all numbers in a tuple.
11. Use a `for` loop to print every element of a tuple.
12. Create a tuple with one element and check its data type.
13. Try to change an element in a tuple. Observe the error and explain
    why it occurs.
14. Unpack a tuple containing a person's name, age, and marks into three
    variables.
15. Swap two variables using tuple unpacking.

------------------------------------------------------------------------

**End of Notes**
