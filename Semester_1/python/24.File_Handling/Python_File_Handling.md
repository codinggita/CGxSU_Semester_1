# Chapter 5: File Handling in Python

These notes use plain text files and Python 3. Run examples in order within each topic. Examples that write to files may replace their contents, so use practice files only.

## 5.1 Introduction to Files

### 1. Why files are required

**Definition:** A file is a named collection of data stored on a storage device.

Variables normally hold data in memory while a program runs. When the program ends, that data is lost unless it has been saved somewhere. Files allow us to save data and use it again later.

```python
name = "Rahul"
print(name)
```

Output:

```text
Rahul
```

This prints the name but does not save it to a file.

Files are useful for saving reports, notes, configuration, logs and student records. A database is useful when we need structured queries, transactions or concurrent access. We do not need a database for every small storage task. Applications often use both.

### 2. File paths

**Definition:** A file path describes the location of a file or folder.

Create this practice folder structure manually:

```text
project/
    notes.txt
    files/
        main.py
        students.txt
        data/
            marks.txt
```

Put any text in the three text files. For now, assume Python is running with `files` as its current working directory (CWD).

#### Relative path

A relative path describes a location starting from the CWD.

| Path | Meaning |
|---|---|
| `students.txt` | File in the current directory |
| `./students.txt` | Same file; `.` means current directory |
| `data/marks.txt` | File inside the data folder |
| `../notes.txt` | File in the parent directory |
| `../../notes.txt` | File two directory levels above, if it exists |

`..` means parent directory. Python can access files outside the CWD if the path is correct and permission is granted.

#### Absolute path

An absolute path describes the complete location of a file, independent of the CWD.

Examples (replace with actual paths on your computer):

```text
C:/Users/Student/project/files/students.txt
/home/student/project/files/students.txt
```

Forward slashes work in Python paths on Windows too, and avoid problems with backslash escape sequences.

#### Checking the CWD

```python
import os
print(os.getcwd())
```

`os` is a built-in standard library module for interacting with the operating system. `getcwd()` returns the current working directory as a string.

Possible output:

```text
C:\Users\Student\project\files
```

**Edge case:** The CWD is not always the folder containing the Python script. It depends on where and how the program was started.

### 3. Opening and closing files

#### Opening a file: `open()`

**Definition:** `open()` is a built-in function that opens a file and returns a file object. A file object lets Python interact with the file.

Syntax for text files:

```python
file = open("file_path", "mode", encoding="utf-8")
```

- `file`: variable holding the returned file object.
- `file_path`: location of the file.
- `mode`: operation allowed on the file. `r` means reading.
- `encoding`: rules used to convert text to bytes or bytes to text.

#### What is UTF-8?

Computers store text as bytes. Encoding converts characters into bytes; decoding converts bytes back into characters. UTF-8 is an encoding that supports English, Marathi, Hindi, Gujarati, emojis and other Unicode characters. It uses one to four bytes per Unicode code point.

For example, `A` uses one byte in UTF-8, `अ` uses three, and `😀` uses four. Other encodings include ASCII (basic English characters), UTF-16 and UTF-32.

When reading, choose the encoding used to create the file. A wrong encoding can cause incorrect text or `UnicodeDecodeError`. If encoding is omitted, Python chooses a default that can depend on the environment. Explicit UTF-8 is a good choice for UTF-8 text files.

#### Closing a file: `close()`

**Definition:** `close()` ends access through the file object and releases associated resources. For writing, it also flushes pending Python-buffered data to the operating system.

Syntax:

```python
file.close()
```

Example (create `students.txt` manually first):

```python
file = open("students.txt", "r", encoding="utf-8")
file.close()
```

There is no printed output. Opening a file does not automatically read or print its contents. Closing does not delete the file.

Now that both operations are understood, try different paths:

```python
file = open("../notes.txt", "r", encoding="utf-8")
file.close()

file = open("data/marks.txt", "r", encoding="utf-8")
file.close()
```

#### Checking whether a file is closed

`closed` is a Boolean attribute of a file object, not a method. It is `False` while open and `True` after closing.

```python
file = open("students.txt", "r", encoding="utf-8")
print(file.closed)
file.close()
print(file.closed)
```

Output:

```text
False
True
```

Edge cases:

- Opening a missing file in `r` mode raises `FileNotFoundError`.
- Lack of access permission may raise `PermissionError`.
- Closing twice is allowed.
- Reading or writing through a closed file object raises `ValueError`. Open the file again to use it.

### 4. File modes

**Definition:** A file mode tells Python what operations are allowed and what to do with existing or missing files.

| Mode | Purpose | Existing file | Missing file |
|---|---|---|---|
| `r` | Read | Preserved | Error |
| `w` | Write | Emptied immediately | Created |
| `a` | Append | Preserved; writes go to end | Created |
| `x` | Exclusive creation for writing | Error | Created |
| `r+` | Read and write | Preserved initially | Error |
| `w+` | Read and write | Emptied immediately | Created |
| `a+` | Read and append | Preserved; writes go to end | Created |
| `x+` | Exclusive creation for reading and writing | Error | Created |

`r` is the default mode. `+` allows both reading and writing. It does not mean append. In `r+`, writing can overwrite existing content at the current position rather than insert new text. In `a+`, the initial position is at the end, so an immediate read normally returns empty text. Mixed modes are listed for reference; start with `r`, `w`, `a` and `x`.

Text mode (`t`) is the default. Binary mode (`b`) works with bytes instead of strings, for example `rb` for reading an image. Do not supply `encoding` in binary mode. This chapter focuses on text files.

Example:

```python
file = open("practice.txt", "w", encoding="utf-8")
file.close()
```

This creates an empty file or clears an existing one, even without writing anything. Use a disposable practice file.

## 5.2 Reading Files

Create `students.txt` manually with the following content. Press Enter after Rahul and Priya, but not after Amit for the exact outputs below.

```text
Rahul
Priya
Amit
```

### 1. `read()`

**Definition:** `read()` reads text from the current reading position and returns a string.

Syntax:

```python
file.read()
file.read(number_of_characters)
```

Example:

```python
file = open("students.txt", "r", encoding="utf-8")
data = file.read()
print(data)
file.close()
```

Output:

```text
Rahul
Priya
Amit
```

Reading a fixed number of characters:

```python
file = open("students.txt", "r", encoding="utf-8")
print(file.read(5))
print(file.read(2))
file.close()
```

Output (there is a blank line before P):

```text
Rahul

P
```

The second call reads the newline after Rahul and then `P`. Python remembers the current reading position. Each read continues from where the previous read stopped.

To show invisible characters, use `repr()`. This built-in function returns a printable representation of a value, showing newline characters as `\n`.

```python
file = open("students.txt", "r", encoding="utf-8")
print(repr(file.read(5)))
print(repr(file.read(2)))
file.close()
```

Output:

```text
'Rahul'
'\nP'
```

Edge cases:

- `read(0)` returns an empty string without advancing.
- `read(1000)` returns only the remaining characters if fewer exist.
- An empty file or end of file returns `''`.
- Calling `read()` twice without reopening normally returns all remaining text first and `''` second.
- `read()` loads all remaining text into memory; avoid it for very large files.

### 2. `readline()`

**Definition:** `readline()` reads one line from the current position and returns a string, including the newline if present.

Syntax:

```python
file.readline()
```

Example:

```python
file = open("students.txt", "r", encoding="utf-8")
print(repr(file.readline()))
print(repr(file.readline()))
print(repr(file.readline()))
print(repr(file.readline()))
file.close()
```

Output:

```text
'Rahul\n'
'Priya\n'
'Amit'
''
```

A blank line is `'\n'`, not `''`. An empty string means end of file when using `readline()` without a size argument.

`print()` adds its own newline, so printing a line that already ends in `\n` may show an extra blank line. Use `print(line, end="")` to prevent `print()` from adding another newline. The `end` keyword argument specifies what `print()` adds after its output.

### 3. `readlines()`

**Definition:** `readlines()` reads all remaining lines and returns a list of strings.

Syntax:

```python
file.readlines()
```

Example:

```python
file = open("students.txt", "r", encoding="utf-8")
lines = file.readlines()
print(lines)
print(lines[0])
file.close()
```

Output (an extra blank line follows Rahul):

```text
['Rahul\n', 'Priya\n', 'Amit']
Rahul

```

Edge cases:

- An empty file returns `[]`.
- Newline characters remain in the strings when present.
- Accessing `lines[0]` on an empty list raises `IndexError`.
- It loads all remaining lines into memory.

#### Comparison

| Method | Return type | Reads |
|---|---|---|
| `read()` | String | All remaining text or a specified number of characters |
| `readline()` | String | One line |
| `readlines()` | List | All remaining lines |

### 4. Processing file contents

Processing means using the text after reading it, for example counting lines or calculating marks.

#### Removing surrounding whitespace

`strip()` is a string method that returns a new string without leading or trailing whitespace, including newline characters. It does not modify the file.

```python
file = open("students.txt", "r", encoding="utf-8")
for line in file:
    print(line.strip())
file.close()
```

Output:

```text
Rahul
Priya
Amit
```

A file object can be used directly in a `for` loop. Each iteration reads the next line. This avoids loading the entire file into a list.

#### Counting non-empty lines

```python
file = open("students.txt", "r", encoding="utf-8")
count = 0
for line in file:
    if line.strip() != "":
        count += 1
file.close()
print(count)
```

Output: `3`

Blank lines and lines containing only whitespace are ignored.

#### Calculating total and average marks

Create `data/marks.txt` with one integer per line:

```text
80
90
70
```

```python
file = open("data/marks.txt", "r", encoding="utf-8")
total = 0
count = 0
for line in file:
    text = line.strip()
    if text != "":
        marks = int(text)
        total += marks
        count += 1
file.close()
print("Total:", total)
if count > 0:
    print("Average:", total / count)
else:
    print("No marks available")
```

Output:

```text
Total: 240
Average: 80.0
```

`int()` converts numeric text into an integer. This example assumes every non-empty line contains a valid integer. Invalid text such as `abc` raises `ValueError`. The condition prevents division by zero when the file is empty.

## 5.3 Writing and Appending Files

### 1. Writing files: `write()`

**Definition:** `write()` writes a string to a text file and returns the number of characters written.

Syntax:

```python
file.write("text")
```

Example:

```python
file = open("output.txt", "w", encoding="utf-8")
count = file.write("Hello")
file.close()
print(count)
```

Console output: `5`

File content:

```text
Hello
```

#### Writing multiple lines

```python
file = open("output.txt", "w", encoding="utf-8")
file.write("Rahul\n")
file.write("Priya\n")
file.close()
```

File content:

```text
Rahul
Priya
```

`\n` represents a newline. Unlike `print()`, `write()` does not add one automatically.

Edge cases:

- Opening in `w` clears old contents immediately.
- `write(100)` raises `TypeError` because a text file expects a string. Use `write(str(100))`; `str()` converts a value to text.
- `write("")` writes zero characters.
- Writing to a file opened in `r` mode raises `io.UnsupportedOperation`.

#### Writing multiple strings: `writelines()`

`writelines()` writes a collection of strings, such as a list. It does not add newlines automatically and returns `None`.

```python
file = open("output.txt", "w", encoding="utf-8")
file.writelines(["Rahul\n", "Priya\n", "Amit\n"])
file.close()
```

File content:

```text
Rahul
Priya
Amit
```

Without the newline characters, the names would be joined together.

### 2. Appending data

**Definition:** Appending means adding new data at the end of a file without removing existing content.

Syntax:

```python
file = open("file_path", "a", encoding="utf-8")
file.write("new text")
file.close()
```

Using the `output.txt` created above:

```python
file = open("output.txt", "a", encoding="utf-8")
file.write("Sneha\n")
file.close()
```

File content:

```text
Rahul
Priya
Amit
Sneha
```

Edge cases:

- If the file does not exist, append mode creates it.
- If the old content does not end with a newline, the new text joins the last line. Append mode does not insert a separator automatically.
- Reading from a file opened only in `a` mode raises `io.UnsupportedOperation`.

### 3. `with open()`

**Definition:** A context manager manages a resource for the duration of a block of code. A file object supports this feature, so Python can close it automatically.

Syntax:

```python
with open("file_path", "mode", encoding="utf-8") as file:
    # Perform file operations here
```

- `with`: keyword that starts a managed block.
- `open(...)`: opens the file and returns a file object.
- `as file`: assigns that file object to the variable `file`.
- `:` starts the block, just like in an `if` or `for` statement.
- Indented statements run while the file is open.
- When execution leaves the block, Python automatically closes the file, even if an error occurs inside it.

Example:

```python
with open("students.txt", "r", encoding="utf-8") as file:
    print(file.read())
    print(file.closed)
print(file.closed)
```

Output:

```text
Rahul
Priya
Amit
False
True
```

The variable still exists outside the block, but the file is closed. Do not attempt to read or write through it afterward.

Writing with `with`:

```python
with open("output.txt", "w", encoding="utf-8") as file:
    file.write("Hello Students\n")
```

No manual `close()` is required. `with` does not prevent errors such as missing files; it manages cleanup once the file is successfully opened.

### 4. Creating output files

An output file stores results generated by a program rather than just printing them to the console.

#### Creating a new file safely with `x` mode

```python
with open("new_report.txt", "x", encoding="utf-8") as file:
    file.write("Student Report\n")
```

This creates a new file. Running the same example again raises `FileExistsError` if the file already exists. Use `w` when replacement is intended.

#### Practical example: Read marks and generate a report

Use the `data/marks.txt` created earlier.

```python
with open("data/marks.txt", "r", encoding="utf-8") as file:
    total = 0
    count = 0
    for line in file:
        text = line.strip()
        if text != "":
            total += int(text)
            count += 1

with open("report.txt", "w", encoding="utf-8") as file:
    file.write("Student Marks Report\n")
    file.write("Total: " + str(total) + "\n")
    if count > 0:
        file.write("Average: " + str(total / count) + "\n")
    else:
        file.write("No marks available\n")
```

Content of `report.txt`:

```text
Student Marks Report
Total: 240
Average: 80.0
```

The first block reads and processes the input file. The second block creates the output file and saves the results. `+` joins strings; `str()` converts the numeric results into strings before joining.

Edge cases:

- `w`, `a` and `x` can create a file, but cannot create missing parent directories. Create the folder manually first.
- A relative output path is resolved from the CWD.
- Do not open the input file in `w` mode accidentally; its original contents will be lost.
- If marks contain invalid integer text, the example raises `ValueError` before opening the report for writing.

