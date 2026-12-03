# 4.6 Sets in Python

## What Is a Set?

A **set** is a collection that stores unique values. Sets are unordered, so they do not keep items in a fixed position. A set can hold values of different types, but its items must be hashable (for example, numbers and strings).

```python
colors = {"red", "blue", "green"}
print(colors)
```

The values may appear in a different order when printed.

## Creating Sets

Use curly braces with comma-separated values to create a non-empty set:

```python
numbers = {2, 4, 6, 8}
```

Repeated values are stored only once:

```python
numbers = {2, 4, 2, 6}
print(numbers)  # {2, 4, 6} (order may vary)
```

Use `set()` to create an empty set. Empty braces `{}` create an empty dictionary, not a set.

```python
empty_set = set()
empty_dictionary = {}
```

You can also make a set from an iterable, such as a list or string:

```python
letters = set("hello")
print(letters)  # {'h', 'e', 'l', 'o'} (order may vary)
```

## Adding Elements

Use `add()` to add one item. If the item is already present, the set stays the same.

```python
fruits = {"apple", "pear"}
fruits.add("mango")
fruits.add("apple")
print(fruits)  # Contains apple, pear, and mango
```

Use `update()` to add all items from an iterable:

```python
fruits.update(["orange", "pear"])
```

## Removing Elements

- `remove(value)` removes the value. It raises `KeyError` if the value is missing.
- `discard(value)` removes the value if present. It does nothing if the value is missing.
- `pop()` removes and returns an arbitrary item, because sets have no fixed order. It raises `KeyError` if the set is empty.
- `clear()` removes all items.

```python
numbers = {10, 20, 30}
numbers.remove(20)
numbers.discard(99)  # No error, even though 99 is missing
print(numbers)       # {10, 30} (order may vary)
```

## Membership

Use `in` or `not in` to check whether a value is in a set. Membership checks are usually fast.

```python
allowed = {"read", "write", "share"}

print("read" in allowed)      # True
print("delete" in allowed)    # False
print("delete" not in allowed)  # True
```

## Set Operations

Set operations make new sets. They do not change the original sets unless you use an in-place operator such as `|=` or `&=`.

Use these sets in the examples below:

```python
A = {1, 2, 3, 4}
B = {3, 4, 5}
```

### Union

The **union** contains every value that is in either set. Repeated values appear once.

```python
print(A | B)
print(A.union(B))
# {1, 2, 3, 4, 5} (order may vary)
```

### Intersection

The **intersection** contains only values found in both sets.

```python
print(A & B)
print(A.intersection(B))
# {3, 4} (order may vary)
```

### Difference

The **difference** contains values in the left set that are not in the right set. The order of the sets matters.

```python
print(A - B)  # {1, 2} (order may vary)
print(B - A)  # {5} (order may vary)
```

You can also write `A.difference(B)` for `A - B`.

### Symmetric Difference

The **symmetric difference** contains values found in either set, but not in both.

```python
print(A ^ B)
print(A.symmetric_difference(B))
# {1, 2, 5} (order may vary)
```

## Quick Reference

| Goal | Operator | Method |
|---|---|---|
| Add one item | — | `add(value)` |
| Add items from an iterable | — | `update(iterable)` |
| Remove an item; error if missing | — | `remove(value)` |
| Remove an item if present | — | `discard(value)` |
| Union | `A | B` | `A.union(B)` |
| Intersection | `A & B` | `A.intersection(B)` |
| Difference | `A - B` | `A.difference(B)` |
| Symmetric difference | `A ^ B` | `A.symmetric_difference(B)` |
| Check membership | — | `value in A` |

## Key Points

- Sets keep unique items and do not have a fixed order.
- Use `set()` to create an empty set.
- Use `add()` for one item and `update()` for many.
- Use `discard()` when a missing item should not cause an error.
- Union combines items; intersection finds shared items.
- Difference keeps items from the left set only.
- Symmetric difference keeps items that appear in exactly one set.
