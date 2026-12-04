# 4.7 Dictionaries in Python

## Key-Value Structures

A **dictionary** stores data as key-value pairs. Each key names or identifies its value. Dictionaries are mutable, so their entries can change after creation.

```python
student = {"name": "Mina", "age": 21, "city": "Pune"}
```

In this example, `"name"` is a key and `"Mina"` is its value. Keys must be unique and hashable. Values can be any type.

## Creating Dictionaries

Write each key, a colon, and its value inside curly braces. Separate pairs with commas.

```python
book = {
    "title": "The Blue Fox",
    "pages": 240,
    "available": True
}
```

Create an empty dictionary with `{}` or `dict()`:

```python
first = {}
second = dict()
```

You can also create one with `dict()` and keyword arguments. These keys are strings:

```python
person = dict(name="Arun", age=19)
```

## Accessing Values

Use a key in square brackets to get its value:

```python
print(student["name"])  # Mina
```

If that key does not exist, square brackets raise a `KeyError`. Use `get()` when a key might be missing:

```python
print(student.get("grade"))              # None
print(student.get("grade", "Not given")) # Not given
```

## Updating Values

Assign a value to an existing key to replace its value:

```python
student["age"] = 22
```

Use `update()` to change or add several pairs at once:

```python
student.update({"age": 23, "course": "Python"})
```

## Adding and Removing Entries

Assigning a value to a new key adds an entry:

```python
student["email"] = "mina@example.com"
```

Use these ways to remove entries:

- `pop(key)` removes the named entry and returns its value. It raises `KeyError` if the key is missing, unless you give it a fallback value.
- `popitem()` removes and returns the last inserted key-value pair.
- `del dictionary[key]` removes an entry by key. It raises `KeyError` if the key is missing.
- `clear()` removes every entry.

```python
age = student.pop("age")
del student["city"]
```

## Traversing Dictionaries

A `for` loop over a dictionary visits its keys:

```python
for key in student:
    print(key)
```

Use `values()` to visit values, or `items()` to visit each key and value together:

```python
for value in student.values():
    print(value)

for key, value in student.items():
    print(key, value)
```

The `in` operator checks keys by default. Use `values()` to check values:

```python
print("name" in student)                  # True: checks keys
print("Mina" in student.values())          # True: checks values
```

## Dictionary Methods

| Method | Purpose | Example |
|---|---|---|
| `get(key, default)` | Gets a value safely; returns the default if the key is missing | `student.get("age", 0)` |
| `keys()` | Provides the dictionary's keys | `student.keys()` |
| `values()` | Provides the dictionary's values | `student.values()` |
| `items()` | Provides key-value pairs | `student.items()` |
| `update(other)` | Adds entries or replaces values | `student.update({"age": 20})` |
| `pop(key)` | Removes a named entry and returns its value | `student.pop("age")` |
| `popitem()` | Removes and returns the last inserted pair | `student.popitem()` |
| `clear()` | Removes all entries | `student.clear()` |

## Quick Summary

- A dictionary holds key-value pairs.
- Keys are unique and must be hashable; values can be any type.
- Use `{}` to create an empty dictionary.
- Use `dictionary[key]` or `get()` to access a value.
- Assign to a key to add an entry or update its value.
- Use `pop()`, `popitem()`, `del`, or `clear()` to remove entries.
- Use `keys()`, `values()`, and `items()` to traverse a dictionary.
