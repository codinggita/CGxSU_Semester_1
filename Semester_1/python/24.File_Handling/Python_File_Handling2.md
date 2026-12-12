# Python File Handling — Part 2

## Additional File Modes: `r+`, `w+`, `a+`, `x+`

These modes allow both reading and writing through the same file object. The `+` symbol enables both operations; it does not change the creation or truncation rules of the base mode.

| Mode | Existing file | Missing file | Initial position |
|---|---|---|---|
| `r+` | Preserved | FileNotFoundError | Beginning |
| `w+` | Emptied | Created | Beginning |
| `a+` | Preserved | Created | End |
| `x+` | FileExistsError | Created | Beginning |

### File pointer and `seek()`

A file pointer is the current position from which the next read or ordinary write takes place. Reading moves the position forward. After reading the whole file, another read normally returns an empty string because the pointer is at the end.

`seek()` changes the current position. For now, use only `seek(0)`, which moves the pointer to the beginning of a text file.

**Syntax:** `file.seek(0)`

Assume `demo.txt` contains `Hello` (without a newline).

```python
with open('demo.txt', 'r', encoding='utf-8') as file:
    print(file.read())
    print(file.read() == '')
    file.seek(0)
    print(file.read())
```

Output:

```text
Hello
True
Hello
```

`with open(...) as file` opens the file, assigns the file object to `file`, and closes it automatically when the block ends. `read()` reads remaining text; `write(text)` writes a string. `encoding='utf-8'` specifies the rules used to convert text to and from bytes.

### `r+` — Read and write without initially deleting content

The file must exist. Writing can overwrite existing content at the current position; it does not insert text between existing characters.

**Syntax:** `open(path, 'r+', encoding='utf-8')`

Assume `demo.txt` contains `Hello` without a newline.

```python
with open('demo.txt', 'r+', encoding='utf-8') as file:
    file.write('Hi')
    file.seek(0)
    print(file.read())
```

Output and final file content: `Hillo`.

The first two ASCII characters are replaced; the remaining three stay unchanged. This example uses ASCII text because overwriting multibyte UTF-8 characters can damage the text. A missing file raises `FileNotFoundError`.

### `w+` — Write and read

Creates a missing file or immediately empties an existing file.

**Syntax:** `open(path, 'w+', encoding='utf-8')`

```python
with open('demo.txt', 'w+', encoding='utf-8') as file:
    file.write('Python')
    file.seek(0)
    print(file.read())
```

Output: `Python`.

Without `seek(0)`, reading immediately after writing returns an empty string. Opening in `w+` deletes old contents even if no write is performed.

### `a+` — Append and read

Creates a missing file. Existing content stays unchanged. Writes always go to the end, even after moving the pointer to the beginning.

**Syntax:** `open(path, 'a+', encoding='utf-8')`

Assume `demo.txt` contains `Hello` without a newline.

```python
with open('demo.txt', 'a+', encoding='utf-8') as file:
    file.write('\nPython')
    file.seek(0)
    print(file.read())
```

Output:

```text
Hello
Python
```

`\n` represents a newline. Append mode does not automatically add one. Reading immediately after opening normally returns an empty string because the initial position is at the end. Moving the pointer changes where reading starts, not where appending writes.

### `x+` — Create a new file and read/write

Creates a new file only if it does not already exist.

**Syntax:** `open(path, 'x+', encoding='utf-8')`

Assume `new.txt` does not exist.

```python
with open('new.txt', 'x+', encoding='utf-8') as file:
    file.write('New file')
    file.seek(0)
    print(file.read())
```

Output: `New file`.

Running this again raises `FileExistsError`. This protects an existing file from accidental replacement. For all four modes, a missing parent directory causes an error; opening a file does not create folders.

---

# 5.4 Text File Processing

Text file processing means reading text and extracting useful information from it.

For the examples in this section, create `story.txt` with these three lines, including a newline after the last line:

```text
Python is fun
Python is easy
Learn Python
```

## Counting lines

A line is a sequence of text ending at a newline or the end of the file. `readlines()` returns a list of lines. `len()` returns the number of items in a list (or characters in a string).

```python
with open('story.txt', 'r', encoding='utf-8') as file:
    lines = file.readlines()
    print(len(lines))
```

Output: `3`.

A blank line counts as a line. An empty file has zero lines. A final line without a newline still counts.

## Counting words

`split()` without arguments separates a string at whitespace (spaces, tabs and newlines). It returns a list of words and ignores repeated whitespace.

**Syntax:** `text.split()`

```python
with open('story.txt', 'r', encoding='utf-8') as file:
    text = file.read()
    words = text.split()
    print(words)
    print(len(words))
```

Output:

```text
['Python', 'is', 'fun', 'Python', 'is', 'easy', 'Learn', 'Python']
8
```

An empty or whitespace-only file has zero words. Punctuation is not removed by `split()`; `Python!` is one token including the exclamation mark.

## Counting characters

`len(text)` counts Unicode code points in a Python string, including spaces and newline characters. It does not count bytes on disk.

```python
with open('story.txt', 'r', encoding='utf-8') as file:
    text = file.read()
    print(len(text))
```

Output: `42` (including three newline characters).

To exclude whitespace, use `isspace()`, which returns True for whitespace characters such as spaces, tabs and newlines.

```python
with open('story.txt', 'r', encoding='utf-8') as file:
    count = 0
    for char in file.read():
        if not char.isspace():
            count += 1
    print(count)
```

Output: `34`.

An empty file has zero characters. Some visible characters, such as combined emoji, contain multiple Unicode code points. Text-mode reading normally converts Windows CRLF line endings to a single newline.

## Searching text

The `in` operator checks whether a substring exists inside a string. `lower()` returns a lowercase version of a string, useful for case-insensitive searches.

```python
with open('story.txt', 'r', encoding='utf-8') as file:
    text = file.read()
    keyword = 'python'
    if keyword.lower() in text.lower():
        print('Found')
    else:
        print('Not found')
```

Output: `Found`.

To count matching lines, loop over the file object. Each iteration returns one line. This avoids reading the entire file at once.

```python
with open('story.txt', 'r', encoding='utf-8') as file:
    count = 0
    for line in file:
        if 'Python' in line:
            count += 1
    print(count)
```

Output: `3`.

A substring search for `cat` also matches `catalog`. To search whole whitespace-separated words, use `keyword in text.split()`; punctuation can still affect matches. An empty search string matches every string, so reject empty keywords if that is not desired.

## Finding frequently occurring words

Word frequency means the number of times each word appears. A dictionary stores each word as a key and its count as a value.

`dictionary.get(key, default)` returns the value for a key, or the default if the key is missing. `strip(chars)` removes any of the specified characters from both ends of a string, not from the middle.

```python
with open('story.txt', 'r', encoding='utf-8') as file:
    words = file.read().lower().split()

frequency = {}
for word in words:
    word = word.strip('.,!?;:')
    if word != '':
        frequency[word] = frequency.get(word, 0) + 1

print(frequency)
```

Output:

```text
{'python': 3, 'is': 2, 'fun': 1, 'easy': 1, 'learn': 1}
```

To find the most frequent word, `items()` returns key-value pairs from a dictionary. The loop below unpacks each pair into `word` and `count`.

```python
most_frequent = None
highest_count = 0
for word, count in frequency.items():
    if count > highest_count:
        most_frequent = word
        highest_count = count

print(most_frequent, highest_count)
```

Output: `python 3`.

This example continues from the previous code. An empty file gives `None 0`. If multiple words tie, the first encountered word wins. The punctuation removal is basic, not a complete natural-language tokenizer.

## Generating summaries

A summary is a short report containing useful statistics about a file. Here we generate a statistical summary, not a summary of the meaning of the text.

`splitlines()` splits a string into lines without keeping line-ending characters. It does not create an extra empty line for a final newline. An f-string inserts values inside braces into a string.

```python
with open('story.txt', 'r', encoding='utf-8') as file:
    text = file.read()

lines = len(text.splitlines())
words = len(text.split())
characters = len(text)
summary = f'Lines: {lines}\nWords: {words}\nCharacters: {characters}\n'

with open('summary.txt', 'w', encoding='utf-8') as file:
    file.write(summary)

print(summary, end='')
```

`end=''` prevents `print()` from adding an extra newline. Output and `summary.txt` contents:

```text
Lines: 3
Words: 8
Characters: 42
```

An empty input produces zero for all counts. An existing summary file is replaced. Keep input and output filenames different to avoid losing source data.

---

# 5.5 CSV Files

## CSV format

CSV stands for Comma-Separated Values. It is a text format commonly used to store tabular data. Each record normally occupies one line; commas separate fields. The first row often contains column names (a header), but a header is not mandatory.

Create `students.csv`:

```csv
name,marks
Ravi,80
Neha,90
Amit,70
```

| name | marks |
|---|---:|
| Ravi | 80 |
| Neha | 90 |
| Amit | 70 |

CSV can contain quoted fields, such as `"Patel, Ravi",80`. A quoted comma belongs to the field, not to the separator. Quoted fields can also contain newlines. Use Python's built-in `csv` module rather than manually splitting at commas.

## Reading CSV files

`import csv` makes the standard library CSV module available. `csv.reader(file)` creates an iterable reader that parses CSV records into lists of strings. `newline=''` lets the CSV module handle newline rules itself; use it when opening CSV files for reading and writing.

**Syntax:** `reader = csv.reader(file)`

```python
import csv

with open('students.csv', 'r', encoding='utf-8', newline='') as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)
```

Output:

```text
['name', 'marks']
['Ravi', '80']
['Neha', '90']
['Amit', '70']
```

Notice that marks are strings, not integers. An empty file produces no rows. A blank record can produce an empty list. A reader is consumed as you iterate over it.

### Reading using column names

`csv.DictReader(file)` uses the first row as column names by default and returns each following record as a dictionary.

```python
import csv

with open('students.csv', 'r', encoding='utf-8', newline='') as file:
    reader = csv.DictReader(file)
    for row in reader:
        print(row['name'], row['marks'])
```

Output:

```text
Ravi 80
Neha 90
Amit 70
```

If the header is missing, the first data row will be treated as column names. A wrong dictionary key raises `KeyError`. A missing field may be returned as `None`.

## Writing CSV files

`csv.writer(file)` creates a writer object. `writerow(row)` writes one record from a list or similar sequence. `writerows(rows)` writes multiple records from a collection of rows. The module handles separators and quoting automatically.

```python
import csv

with open('output.csv', 'w', encoding='utf-8', newline='') as file:
    writer = csv.writer(file)
    writer.writerow(['name', 'marks'])
    writer.writerows([['Ravi', 80], ['Neha', 90]])
```

Final `output.csv`:

```csv
name,marks
Ravi,80
Neha,90
```

Use `a` instead of `w` to append records to an existing CSV. Do not write the header again when appending to a file that already has one. `w` replaces existing content. The writer converts numeric values to text automatically.

## Basic CSV data processing

Suppose we want total marks, average marks and names of students scoring at least 80. `int(value)` converts a valid integer string into an integer. `len()` counts list items. Division by zero is avoided by checking the count first.

```python
import csv

total = 0
count = 0
with open('students.csv', 'r', encoding='utf-8', newline='') as file:
    reader = csv.DictReader(file)
    for row in reader:
        marks = int(row['marks'])
        total += marks
        count += 1
        if marks >= 80:
            print(row['name'])

print('Total:', total)
if count > 0:
    print('Average:', total / count)
else:
    print('No student records')
```

Output:

```text
Ravi
Neha
Total: 240
Average: 80.0
```

This example assumes a valid header and integer marks. Empty or non-numeric marks cause `ValueError`; missing fields can cause `TypeError`. A header-only file has no student records. A real application should validate records before calculating results.

---

# 5.6 JSON

## JSON structure

JSON stands for JavaScript Object Notation. It is a text format for storing and exchanging structured data. It is language-independent and commonly used by web APIs and configuration files.

A JSON object contains key-value pairs inside braces. A JSON array contains ordered values inside square brackets. Values may be strings, numbers, objects, arrays, booleans or null.

```json
{
  "name": "Ravi",
  "marks": [80, 90],
  "passed": true,
  "remark": null
}
```

| JSON type | Python equivalent |
|---|---|
| Object | dict |
| Array | list |
| String | str |
| Integer number | int |
| Decimal number | float |
| true / false | True / False |
| null | None |

JSON keys and strings require double quotes. JSON does not allow trailing commas or Python-style comments. A JSON document may also contain a single value, not only an object or array.

## Reading JSON

Python provides the built-in `json` module. `json.load(file)` reads a JSON document from an open file and converts it into Python data.

Save the JSON example above as `student.json`.

**Syntax:** `data = json.load(file)`

```python
import json

with open('student.json', 'r', encoding='utf-8') as file:
    student = json.load(file)

print(student['name'])
print(student['marks'])
print(student['passed'])
print(student['remark'])
```

Output:

```text
Ravi
[80, 90]
True
None
```

An empty file or invalid JSON raises `json.JSONDecodeError`. A missing file raises `FileNotFoundError`. Reading JSON does not guarantee that the expected keys are present.

## Writing JSON

`json.dump(data, file)` converts Python data into JSON and writes it to an open file. `indent=4` adds indentation for readability. `ensure_ascii=False` keeps non-ASCII characters readable instead of escaping them; UTF-8 can store these characters.

**Syntax:** `json.dump(data, file, indent=4, ensure_ascii=False)`

```python
import json

student = {'name': 'Neha', 'marks': 90, 'passed': True}
with open('result.json', 'w', encoding='utf-8') as file:
    json.dump(student, file, indent=4, ensure_ascii=False)
```

Final `result.json`:

```json
{
    "name": "Neha",
    "marks": 90,
    "passed": true
}
```

The `w` mode replaces old contents. Not all Python objects can be converted directly: a set, for example, raises `TypeError`. Do not append a second JSON object using `a` and `dump()` because two separate objects do not form one valid JSON document.

## Working with JSON lists and dictionaries

Create `students.json` containing an array of objects:

```json
[
    {"name": "Ravi", "marks": 80},
    {"name": "Neha", "marks": 90},
    {"name": "Amit", "marks": 70}
]
```

`json.load()` converts this array into a Python list of dictionaries. Access individual dictionaries using list indexing, and access values using dictionary keys.

```python
import json

with open('students.json', 'r', encoding='utf-8') as file:
    students = json.load(file)

print(students[0]['name'])
for student in students:
    if student['marks'] >= 80:
        print(student['name'], student['marks'])
```

Output:

```text
Ravi
Ravi 80
Neha 90
```

### Adding a student to a JSON file

Read the existing list, modify it, then write the complete list back. `append(value)` adds one item to the end of a Python list.

```python
import json

with open('students.json', 'r', encoding='utf-8') as file:
    students = json.load(file)

students.append({'name': 'Priya', 'marks': 85})

with open('students.json', 'w', encoding='utf-8') as file:
    json.dump(students, file, indent=4)
```

Final file contents (shown compactly; the actual file has indentation):

```json
[
    {"name": "Ravi", "marks": 80},
    {"name": "Neha", "marks": 90},
    {"name": "Amit", "marks": 70},
    {"name": "Priya", "marks": 85}
]
```

An empty JSON array `[]` is valid and can accept new items. Indexing an empty list raises `IndexError`. A JSON object `{}` is a dictionary, not a list, so list `append()` cannot be used on it. Running the addition code twice adds Priya twice; uniqueness is not enforced automatically.
