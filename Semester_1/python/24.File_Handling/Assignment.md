# Python File Handling Assignment

## Easy

### 1. Create a Student File

Create `students.txt` using write mode. Write the given name into the file and close it.

**Input:** `Rahul`

**Expected file content (`students.txt`):**

``` text
Rahul
```

### 2. Read an Entire File

Open `message.txt` in read mode, display its entire content using `read()`, and close the file.

**Input (`message.txt`):**

``` text
Hello Students
Welcome to Python
```

**Expected output:**

``` text
Hello Students
Welcome to Python
```

### 3. Read the First Two Lines

Use `readline()` to display only the first two lines of `subjects.txt` without adding extra blank lines.

**Input (`subjects.txt`):**

``` text
Python
Git
Mathematics
```

**Expected output:**

``` text
Python
Git
```

### 4. Read All Lines as a List

Use `readlines()` to read `colors.txt` and print the resulting list. Assume every input line ends with a newline.

**Input (`colors.txt`):**

``` text
Red
Green
Blue
```

**Expected output:**

``` python
['Red\n', 'Green\n', 'Blue\n']
```

### 5. Append a New Student

Append the given student name to `students.txt` without deleting existing content. Assume the existing last line ends with a newline.

**Input (`students.txt`):**

``` text
Rahul
Priya
```

**New name:** `Amit`

**Expected file content:**

``` text
Rahul
Priya
Amit
```

## Intermediate

### 6. Count Lines in a File

Read `notes.txt` using `with open()` and count its lines, including blank lines. An empty file should produce zero.

**Input (`notes.txt`):**

``` text
Python is easy

Files store data
```

**Expected output:**

``` text
Total lines: 3
```

### 7. Count Words in a File

Count all whitespace-separated words in `story.txt`. Ignore extra spaces and blank lines.

**Input (`story.txt`):**

``` text
Python is fun
I love coding
```

**Expected output:**

``` text
Total words: 6
```

### 8. Calculate Total and Average Marks

Read integer marks from `marks.txt`, one per line. Ignore blank lines. Display the total and average. If no marks exist, display `No marks available`.

**Input (`marks.txt`):**

``` text
70
80
90
```

**Expected output:**

``` text
Total: 240
Average: 80.0
```

### 9. Copy File Contents

Read `source.txt` and copy its entire text into `destination.txt` using `with open()`. Replace any existing destination content. Preserve blank lines.

**Input (`source.txt`):**

``` text
Learning Python

File handling is useful
```

**Expected file content (`destination.txt`):**

``` text
Learning Python

File handling is useful
```

### 10. Read a File Outside the Current Directory

Assume the current working directory is `project/files` and `marks.txt` is inside `project/data`. Read and display the file using a relative path. The folders and file already exist.

**Input (`project/data/marks.txt`):**

``` text
85
95
```

**Expected output:**

``` text
85
95
```

## Challenging

### 11. Separate Even and Odd Numbers

Read integers from `numbers.txt`, one per line. Write even numbers to `even.txt` and odd numbers to `odd.txt`, preserving their original order. Ignore blank lines. Create both output files even if one has no matching numbers.

**Input (`numbers.txt`):**

``` text
10
7
4
9
0
-3
```

**Expected file content (`even.txt`):**

``` text
10
4
0
```

**Expected file content (`odd.txt`):**

``` text
7
9
-3
```

### 12. Remove Blank Lines

Read `raw.txt` and create `clean.txt` containing only non-blank lines. Treat lines containing only spaces as blank. Preserve the order and text of the remaining lines.

**Input (`raw.txt`):**

``` text
Python

Git
   
HTML
```

**Expected file content (`clean.txt`):**

``` text
Python
Git
HTML
```

### 13. Search for a Word

Read `message.txt` and count how many times the given word appears as a complete whitespace-separated word, ignoring letter case. Assume the input contains no punctuation.

**Input (`message.txt`):**

``` text
Python is fun
python is useful
Python programming
```

**Search word:** `python`

**Expected output:**

``` text
Occurrences: 3
```

### 14. Generate a Student Result Report

Read `marks.txt`, where each line contains a student name (one word) and an integer mark separated by a space. Write each name and result to `result.txt`. Marks of 40 or above are Pass; lower marks are Fail. Ignore blank lines.

**Input (`marks.txt`):**

``` text
Rahul 85
Priya 39
Amit 40
Neha 92
```

**Expected file content (`result.txt`):**

``` text
Rahul Pass
Priya Fail
Amit Pass
Neha Pass
```

### 15. Append Without Joining Lines

Append a new message to `diary.txt` without overwriting existing content. If the existing file is non-empty and its last line does not end with a newline, insert a newline before the new message. If the file is empty or missing, write the message without a leading blank line. Use reading and appending modes; for the missing-file case, you may first open and close the file in append mode to create it.

**Input (`diary.txt`, no newline after the last line):**

``` text
Day 1: Learned Python
```

**New message:** `Day 2: Learned file handling`

**Expected file content:**

``` text
Day 1: Learned Python
Day 2: Learned file handling
```
