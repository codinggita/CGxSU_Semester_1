# Python Dictionary Assignment

## Problem 1 — Easy
**Problem Statement:** Create a dictionary from the given name and age, then print the dictionary.
**Input:**
```text
name: Asha
age: 19
```
**Output:**
```text
{'name': 'Asha', 'age': 19}
```

## Problem 2 — Easy
**Problem Statement:** Given a dictionary and a key, print the value for that key.
**Input:**
```text
{'name': 'Ravi', 'city': 'Pune'}
city
```
**Output:**
```text
Pune
```

## Problem 3 — Easy
**Problem Statement:** Given a dictionary of a product and its price, update the price and print the dictionary.
**Input:**
```text
{'item': 'pen', 'price': 10}
price = 15
```
**Output:**
```text
{'item': 'pen', 'price': 15}
```

## Problem 4 — Easy
**Problem Statement:** Given a dictionary and a new key-value pair, add the pair and print the dictionary.
**Input:**
```text
{'name': 'Mina'}
course: Python
```
**Output:**
```text
{'name': 'Mina', 'course': 'Python'}
```

## Problem 5 — Easy
**Problem Statement:** Given a dictionary and a key, remove that key and its value. Print the updated dictionary. The key is guaranteed to exist.
**Input:**
```text
{'red': '#f00', 'green': '#0f0', 'blue': '#00f'}
green
```
**Output:**
```text
{'red': '#f00', 'blue': '#00f'}
```

## Problem 6 — Moderate
**Problem Statement:** Given a dictionary of subject marks, print each subject and mark on a separate line in the input order.
**Input:**
```text
{'Math': 90, 'Science': 85, 'English': 88}
```
**Output:**
```text
Math 90
Science 85
English 88
```

## Problem 7 — Moderate
**Problem Statement:** Given a dictionary and a key that may be missing, print its value. If the key is missing, print `Unknown`.
**Input:**
```text
{'name': 'Arun', 'age': 20}
city
```
**Output:**
```text
Unknown
```

## Problem 8 — Moderate
**Problem Statement:** Given a dictionary of item names and prices, print the total price of all items.
**Input:**
```text
{'book': 120, 'pen': 15, 'bag': 500}
```
**Output:**
```text
635
```

## Problem 9 — Moderate
**Problem Statement:** Given two dictionaries, combine them and print the result. If a key appears in both, use the value from the second dictionary.
**Input:**
```text
{'a': 1, 'b': 2}
{'b': 5, 'c': 3}
```
**Output:**
```text
{'a': 1, 'b': 5, 'c': 3}
```

## Problem 10 — Moderate
**Problem Statement:** Given a list of words, count how many times each word appears. Print the word-count dictionary.
**Input:**
```text
apple pear apple mango pear apple
```
**Output:**
```text
{'apple': 3, 'pear': 2, 'mango': 1}
```

## Problem 11 — Hard
**Problem Statement:** Given a dictionary of students and their marks, print the name and marks of the student with the highest marks. The highest score is unique.
**Input:**
```text
{'Asha': 82, 'Ravi': 95, 'Mina': 88}
```
**Output:**
```text
Ravi 95
```

## Problem 12 — Hard
**Problem Statement:** Given a dictionary of students with nested dictionaries of subject marks, print the named student's mark in the requested subject.
**Input:**
```text
{'Asha': {'Math': 90, 'Science': 85}, 'Ravi': {'Math': 78, 'Science': 92}}
Ravi
Science
```
**Output:**
```text
92
```

## Problem 13 — Hard
**Problem Statement:** Given a dictionary mapping names to unique ID numbers, create and print a new dictionary mapping each ID number to its name.
**Input:**
```text
{'Asha': 101, 'Ravi': 102, 'Mina': 103}
```
**Output:**
```text
{101: 'Asha', 102: 'Ravi', 103: 'Mina'}
```

## Problem 14 — Hard
**Problem Statement:** Given a dictionary of products and prices, print the names of all products whose price is at least the given minimum. Print the names in alphabetical order, one per line.
**Input:**
```text
{'tea': 40, 'coffee': 80, 'juice': 60, 'water': 20}
60
```
**Output:**
```text
coffee
juice
```

## Problem 15 — Hard
**Problem Statement:** Given a dictionary of departments and employee lists, print each employee with their department. Print one `employee: department` pair per line, sorting lines alphabetically by employee name.
**Input:**
```text
{'Sales': ['Asha', 'Ravi'], 'Tech': ['Mina', 'Ravi']}
```
**Output:**
```text
Asha: Sales
Mina: Tech
Ravi: Sales, Tech
```
