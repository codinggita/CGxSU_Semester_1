# Python Notes: Lists, List Slicing, and Nested Lists

## 4.2 Lists

### 1. What Is a List?

A **list** is a built-in Python data type used to store multiple values
in one variable.

-   Lists keep their elements in an ordered sequence.
-   Lists are **mutable**, which means we can change them after creating
    them.
-   A list can contain values of the same or different data types.
-   Duplicate values are allowed.
-   We create a list using square brackets `[]`.

``` python
marks = [75, 80, 92, 68]
names = ["Aarav", "Diya", "Kabir"]
mixed = ["Saurabh", 25, 85.5, True]

print(marks)
print(names)
print(mixed)
```

An empty list can be created like this:

``` python
empty_list = []
print(empty_list)
```

### 2. Accessing Elements: Indexing

Each element in a list has an index. Python uses **zero-based
indexing**, so the first element has index `0`.

``` python
fruits = ["apple", "banana", "mango", "orange"]

print(fruits[0])  # apple
print(fruits[1])  # banana
print(fruits[3])  # orange
```

#### Negative Indexing

Negative indexes count from the end of the list.

-   `-1` refers to the last element.
-   `-2` refers to the second-last element.
-   `-3` refers to the third-last element.

``` python
fruits = ["apple", "banana", "mango", "orange"]

print(fruits[-1])  # orange
print(fruits[-2])  # mango
```

Using an index that does not exist causes an `IndexError`.

``` python
numbers = [10, 20, 30]
# print(numbers[5])  # IndexError
```

### 3. Updating Elements

Lists are mutable. We can update an element by assigning a new value to
its index.

``` python
colors = ["red", "blue", "green"]

colors[1] = "yellow"

print(colors)
# ['red', 'yellow', 'green']
```

We can also update an element using a negative index:

``` python
colors[-1] = "purple"
print(colors)
# ['red', 'yellow', 'purple']
```

### 4. Traversing a List

**Traversing** means visiting each element of a list one by one.

#### Using a `for` loop

``` python
numbers = [10, 20, 30, 40]

for number in numbers:
    print(number)
```

#### Using a `while` loop

``` python
numbers = [10, 20, 30, 40]

index = 0

while index < len(numbers):
    print(numbers[index])
    index += 1
```

#### Traversing with indexes

Use `range()` and `len()` when the index is also needed.

``` python
names = ["Aarav", "Diya", "Kabir"]

for index in range(len(names)):
    print(index, names[index])
```

### 5. Adding Elements

Python provides several methods to add elements to a list.

#### `append()`

Adds one element at the end of the list.

``` python
numbers = [10, 20, 30]

numbers.append(40)

print(numbers)
# [10, 20, 30, 40]
```

If we append a list, that entire list becomes one nested element.

``` python
numbers = [10, 20]
numbers.append([30, 40])

print(numbers)
# [10, 20, [30, 40]]
```

#### `insert()`

Adds an element at a specific index. Existing elements from that
position move to the right.

``` python
fruits = ["apple", "mango"]

fruits.insert(1, "banana")

print(fruits)
# ['apple', 'banana', 'mango']
```

#### `extend()`

Adds each element from another iterable to the end of the list.

``` python
numbers = [10, 20]

numbers.extend([30, 40])

print(numbers)
# [10, 20, 30, 40]
```

**Difference between `append()` and `extend()`**

``` python
a = [1, 2]
a.append([3, 4])
print(a)  # [1, 2, [3, 4]]

b = [1, 2]
b.extend([3, 4])
print(b)  # [1, 2, 3, 4]
```

-   `append()` adds its argument as a single element.
-   `extend()` adds the elements from its argument one by one.

### 6. Removing Elements

Python provides multiple ways to remove elements.

#### `remove()`

Removes the first matching value. It raises a `ValueError` if the value
is not found.

``` python
numbers = [10, 20, 30, 20]

numbers.remove(20)

print(numbers)
# [10, 30, 20]
```

#### `pop()`

Removes and returns an element.

-   `pop()` removes the last element.
-   `pop(index)` removes the element at the given index.

``` python
numbers = [10, 20, 30, 40]

last_value = numbers.pop()
print(last_value)  # 40
print(numbers)     # [10, 20, 30]

removed_value = numbers.pop(1)
print(removed_value)  # 20
print(numbers)        # [10, 30]
```

#### `del`

The `del` statement removes an element using its index. It can also
delete a slice or the whole list variable.

``` python
numbers = [10, 20, 30, 40]

del numbers[1]

print(numbers)
# [10, 30, 40]
```

#### `clear()`

Removes all elements but keeps the list variable.

``` python
numbers = [10, 20, 30]

numbers.clear()

print(numbers)
# []
```

### 7. Common List Methods

  ----------------------------------------------------------------------------
  Method                  Purpose                 Example
  ----------------------- ----------------------- ----------------------------
  `append(x)`             Adds `x` at the end     `items.append(5)`

  `insert(i, x)`          Adds `x` at index `i`   `items.insert(1, 5)`

  `extend(iterable)`      Adds all elements from  `items.extend([5, 6])`
                          an iterable             

  `remove(x)`             Removes the first       `items.remove(5)`
                          matching `x`            

  `pop(i)`                Removes and returns element at index `i` without index removes last                    `items.pop()`

  `clear()`               Removes all elements    `items.clear()`

  `index(x)`              Returns the index of    `items.index(5)`
                          the first matching `x`  

  `count(x)`              Counts occurrences of   `items.count(5)`
                          `x`                     

  `sort()`                Sorts the list in place `items.sort()`

  `reverse()`             Reverses the list in    `items.reverse()`
                          place                   

  `copy()`                Creates a shallow copy  `new_items = items.copy()`
                          of the list             
  ----------------------------------------------------------------------------

Examples:

``` python
numbers = [30, 10, 20, 10]

print(numbers.count(10))  # 2
print(numbers.index(20))  # 2

numbers.sort()
print(numbers)            # [10, 10, 20, 30]

numbers.reverse()
print(numbers)            # [30, 20, 10, 10]
```

**Important:** Methods such as `append()`, `sort()`, and `reverse()`
change the existing list. They do not return the updated list. Their
return value is usually `None`.

``` python
numbers = [3, 1, 2]

result = numbers.sort()

print(numbers)  # [1, 2, 3]
print(result)   # None
```

### 8. Membership Operators

The `in` and `not in` operators check whether a value exists in a list.

``` python
fruits = ["apple", "banana", "mango"]

print("banana" in fruits)      # True
print("grapes" in fruits)      # False
print("grapes" not in fruits)  # True
```

Membership checks are useful before removing or processing a value.

``` python
names = ["Aarav", "Diya", "Kabir"]

if "Diya" in names:
    print("Name found")
else:
    print("Name not found")
```

### 9. Finding the Length of a List

The built-in `len()` function returns the number of elements in a list.

``` python
numbers = [10, 20, 30, 40]

print(len(numbers))  # 4
```

An empty list has length `0`.

``` python
items = []
print(len(items))  # 0
```

Remember: list indexes start at `0`, but `len()` returns the total
number of elements.

For a list with 4 elements, valid positive indexes are `0`, `1`, `2`,
and `3`.

------------------------------------------------------------------------

## 4.3 List Slicing

### 1. What Is List Slicing?

**Slicing** means extracting a part of a list.

Slicing creates a **new list**. It does not change the original list.

### 2. Basic Slicing Syntax

``` python
list_name[start:stop:step]
```

  Part      Meaning
  --------- ----------------------------------------------------
  `start`   Index where slicing begins; included in the result
  `stop`    Index where slicing ends; excluded from the result
  `step`    Number of positions to move each time

All three parts are optional.

### 3. Start and Stop

The start index is included, but the stop index is excluded.

``` python
numbers = [10, 20, 30, 40, 50]

print(numbers[1:4])
# [20, 30, 40]
```

Here: - Start is index `1`, whose value is `20`. - Stop is index `4`,
whose value is `50`. - Index `4` is not included.

#### Leaving Start Empty

If start is omitted, Python starts from the beginning.

``` python
numbers = [10, 20, 30, 40, 50]

print(numbers[:3])
# [10, 20, 30]
```

#### Leaving Stop Empty

If stop is omitted, Python continues to the end.

``` python
numbers = [10, 20, 30, 40, 50]

print(numbers[2:])
# [30, 40, 50]
```

#### Leaving Both Empty

``` python
numbers = [10, 20, 30, 40, 50]

print(numbers[:])
# [10, 20, 30, 40, 50]
```

This creates a shallow copy of the list.

### 4. Using Step

The step controls how many positions Python moves between selected
elements.

``` python
numbers = [10, 20, 30, 40, 50, 60]

print(numbers[0:6:2])
# [10, 30, 50]
```

Python selects indexes `0`, `2`, and `4`.

A step of `1` selects every element in the given range.

``` python
print(numbers[0:5:1])
# [10, 20, 30, 40, 50]
```

A step of `2` selects every second element.

``` python
print(numbers[::2])
# [10, 30, 50]
```

### 5. Negative Indexing in Slices

Negative indexes can also be used in slicing.

``` python
letters = ["A", "B", "C", "D", "E"]

print(letters[-4:-1])
# ['B', 'C', 'D']
```

The stop index is still excluded.

### 6. Reverse Slicing

A negative step moves through the list from right to left.

``` python
numbers = [10, 20, 30, 40, 50]

print(numbers[::-1])
# [50, 40, 30, 20, 10]
```

This is a common way to create a reversed copy of a list.

Other examples:

``` python
numbers = [10, 20, 30, 40, 50, 60]

print(numbers[5:1:-1])
# [60, 50, 40, 30]

print(numbers[::-2])
# [60, 40, 20]
```

**Important:** With a negative step, the start usually needs to be to
the right of the stop. The stop index remains excluded.

### 7. Slicing Does Not Modify the Original List

``` python
numbers = [10, 20, 30, 40, 50]

part = numbers[1:4]

print(part)     # [20, 30, 40]
print(numbers)  # [10, 20, 30, 40, 50]
```

To replace part of a list, assign to a slice:

``` python
numbers = [10, 20, 30, 40, 50]

numbers[1:3] = [200, 300]

print(numbers)
# [10, 200, 300, 40, 50]
```

------------------------------------------------------------------------

## 4.4 Nested Lists

### 1. What Is a Nested List?

A **nested list** is a list that contains one or more lists as its
elements.

Nested lists are useful for representing grouped data, tables, grids,
and matrices.

``` python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print(matrix)
```

Here: - The outer list contains three elements. - Each element is itself
a list. - Each inner list contains three numbers.

### 2. Accessing Elements in a Nested List

Use more than one index to access an element.

``` python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print(matrix[0])     # [1, 2, 3]
print(matrix[1])     # [4, 5, 6]
print(matrix[0][0])  # 1
print(matrix[1][2])  # 6
print(matrix[2][1])  # 8
```

The first index selects the inner list. The second index selects an
element from that inner list.

For example, `matrix[1][2]` means: 1. `matrix[1]` selects the second
row: `[4, 5, 6]`. 2. `[2]` selects the third element of that row: `6`.

### 3. Updating Elements in a Nested List

We can update an element by using its row and column indexes.

``` python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

matrix[1][1] = 50

print(matrix)
# [[1, 2, 3], [4, 50, 6], [7, 8, 9]]
```

### 4. Traversing a Nested List

A nested list can be traversed using nested loops.

``` python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

for row in matrix:
    for value in row:
        print(value)
```

-   The outer loop visits each inner list (row).
-   The inner loop visits each value in that row.

#### Printing Rows Separately

``` python
for row in matrix:
    print(row)
```

#### Printing in a Table Format

``` python
for row in matrix:
    for value in row:
        print(value, end=" ")
    print()
```

Output:

``` text
1 2 3
4 5 6
7 8 9
```

### 5. Two-Dimensional Data

Two-dimensional data is data arranged in rows and columns.

Examples: - Student marks in different subjects. - Seats in a
classroom. - A chessboard. - Monthly sales for different shops. - Tables
of numbers.

Example: marks of three students in three subjects.

``` python
marks = [
    [80, 75, 90],
    [65, 85, 70],
    [95, 90, 88]
]
```

Each inner list represents one student. Each value represents marks in a
subject.

Accessing the first student's marks in the second subject:

``` python
print(marks[0][1])
# 75
```

Calculating the total marks of the first student:

``` python
total = 0

for mark in marks[0]:
    total += mark

print(total)
# 245
```

### 6. Basic Matrix Representation

A **matrix** is a rectangular arrangement of values in rows and columns.
In Python, a simple matrix can be represented using a nested list.

Example of a 2 × 3 matrix (2 rows and 3 columns):

``` python
matrix = [
    [1, 2, 3],
    [4, 5, 6]
]
```

Visual representation:

``` text
       Column 0  Column 1  Column 2

Row 0     1         2         3
Row 1     4         5         6
```

Accessing matrix values:

``` python
print(matrix[0][0])  # 1
print(matrix[0][2])  # 3
print(matrix[1][1])  # 5
```

Finding the number of rows and columns:

``` python
rows = len(matrix)
columns = len(matrix[0])

print("Rows:", rows)        # 2
print("Columns:", columns)  # 3
```

This example assumes the matrix has at least one row and all rows have
the same number of columns.

#### Adding Two Matrices

Two matrices can be added when they have the same number of rows and
columns. Add values at matching positions.

``` python
a = [
    [1, 2],
    [3, 4]
]

b = [
    [5, 6],
    [7, 8]
]

result = [
    [0, 0],
    [0, 0]
]

for row in range(2):
    for column in range(2):
        result[row][column] = a[row][column] + b[row][column]

print(result)
# [[6, 8], [10, 12]]
```

------------------------------------------------------------------------

## Quick Revision

### Lists

-   A list stores multiple values in one variable.
-   Lists use square brackets `[]`.
-   Lists are ordered, mutable, and allow duplicate values.
-   Positive indexing starts at `0`.
-   Negative indexing starts at `-1` from the end.
-   `append()` adds one element at the end.
-   `insert()` adds an element at a chosen index.
-   `extend()` adds elements from another iterable.
-   `remove()` removes the first matching value.
-   `pop()` removes and returns an element.
-   `clear()` removes all elements.
-   `len()` returns the number of elements.
-   `in` and `not in` check membership.

### List Slicing

-   General syntax: `list_name[start:stop:step]`.
-   Start is included.
-   Stop is excluded.
-   Step controls the gap between selected elements.
-   `numbers[:3]` selects from the beginning up to index `3` (excluded).
-   `numbers[2:]` selects from index `2` to the end.
-   `numbers[::-1]` returns a reversed copy.

### Nested Lists

-   A nested list contains other lists.
-   `matrix[row][column]` accesses an individual value.
-   Nested loops are commonly used to traverse nested lists.
-   A two-dimensional list can represent rows and columns.
-   A matrix is a rectangular arrangement of values.

## Common Mistakes to Avoid

1.  **Using an invalid index**

    ``` python
    numbers = [10, 20, 30]
    # numbers[3]  # IndexError
    ```

    The last valid positive index is `len(numbers) - 1`.

2.  **Confusing `append()` and `extend()`**

    ``` python
    values = [1, 2]
    values.append([3, 4])
    # [1, 2, [3, 4]]
    ```

    `append()` adds the entire list as one element.

3.  **Expecting the stop index in a slice**

    ``` python
    numbers = [10, 20, 30, 40]
    print(numbers[1:3])
    # [20, 30]
    ```

    Index `3` is not included.

4.  **Expecting `sort()` to return a sorted list**

    ``` python
    numbers = [3, 1, 2]
    numbers.sort()
    print(numbers)  # [1, 2, 3]
    ```

    `sort()` changes the original list and returns `None`.

5.  **Using only one index for a nested value**

    ``` python
    matrix = [[1, 2], [3, 4]]
    print(matrix[1])     # [3, 4]
    print(matrix[1][0])  # 3
    ```

    Use two indexes to access a value inside an inner list.

## Practice Questions

1.  Create a list of five numbers and print the first and last elements.
2.  Create a list of five names. Update the second name.
3.  Traverse a list of numbers using a `for` loop and print each number.
4.  Add an element using `append()`, `insert()`, and `extend()`. Observe
    the difference.
5.  Remove an element using `remove()` and `pop()`.
6.  Check whether a given value exists in a list using `in`.
7.  Find the length of a list without manually counting its elements.
8.  Given a list of ten numbers, print the first five elements using
    slicing.
9.  Given a list, print every second element using slicing.
10. Reverse a list using slicing without changing the original list.
11. Create a nested list containing three rows of three numbers. Print
    the middle element.
12. Traverse a 2D list using nested loops and print it in row-and-column
    format.
13. Create a 2 × 2 matrix and calculate the sum of all its elements.
14. Create two 2 × 2 matrices and add them using nested loops.

------------------------------------------------------------------------

