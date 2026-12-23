# Practice Questions

## Strings

### 1. Count letters

Read a line of text. Count only the letters. Ignore spaces, digits and punctuation.

**Input**

```text
Room 12-B!
```

**Output**

```text
Letters = 5
```

### 2. Count digits and spaces

Read a line of text. Count digits and spaces separately. Count each digit of a number.

**Input**

```text
Bus 24 at 9
```

**Output**

```text
Digits = 3
Spaces = 3
```

### 3. Find a letter

Read a line of text and then a single letter. Count how many times the letter appears, ignoring case.

**Input**

```text
Banana Shake
A
```

**Output**

```text
Count = 4
```

### 4. Count vowels

Read a line of text. Count all vowels, including repeated vowels. Ignore non-letter characters.

**Input**

```text
AUDIO 2.0!
```

**Output**

```text
Vowels = 5
```

### 5. Count consonants

Read a line of text. Count only letters that are not vowels. Ignore digits, punctuation and spaces.

**Input**

```text
Fast Train 7!
```

**Output**

```text
Consonants = 6
```

### 6. Check the case of letters

Read a product code. Count uppercase and lowercase letters separately. Ignore all other characters.

**Input**

```text
AbC-12xYz
```

**Output**

```text
Uppercase = 3
Lowercase = 3
```

### 7. Analyse a signboard

Read a signboard message. Count vowels and consonants separately. Treat uppercase and lowercase letters alike. Ignore spaces, digits and punctuation.

**Input**

```text
Gate 4: Open!
```

**Output**

```text
Vowels = 4
Consonants = 4
```

### 8. Inspect a username

Read a username. Count uppercase and lowercase letters separately. Ignore digits, underscores and other symbols.

**Input**

```text
Code_Lab42X
```

**Output**

```text
Uppercase = 3
Lowercase = 5
```

## Lists

### 9. Add daily sales

Read a list of integer sales amounts. Print the total.

**Input**

```text
120 80 50 100
```

**Output**

```text
Total = 350
```

### 10. Count even and odd numbers

Read a list of integers. Count even and odd values separately. Zero is even.

**Input**

```text
0 3 8 5 10 12
```

**Output**

```text
Even = 4
Odd = 2
```

### 11. Count a chosen value

Read a list of integers. Read a target integer on the next line. Print how often it appears, or 0 if it is missing.

**Input**

```text
4 2 4 7 4 8
4
```

**Output**

```text
Count = 3
```

### 12. Find the temperature range

Read a list of integer temperatures. Print the highest and lowest temperatures, then their difference.

**Input**

```text
-3 4 0 9 -1
```

**Output**

```text
Highest = 9
Lowest = -3
Difference = 12
```

### 13. Busiest day

Read the number of visitors for each day. Print the largest visitor count and the number of days that reached it.

**Input**

```text
18 24 21 24 19 24
```

**Output**

```text
Most visitors = 24
Days = 3
```

### 14. Cheapest ticket

Read a list of ticket prices in whole rupees. Print the lowest price and how many tickets have that price.

**Input**

```text
150 120 180 120 160
```

**Output**

```text
Lowest price = 120
Tickets = 2
```

### 15. Best jump

Read a list of jump distances in centimetres. Print the longest distance and how many jumps reached it.

**Input**

```text
145 160 155 160 148
```

**Output**

```text
Longest jump = 160
Count = 2
```

### 16. Fastest lap

Read a list of lap times in seconds. Print the fastest time and how many laps took that time.

**Input**

```text
58 54 56 54 60 54
```

**Output**

```text
Fastest time = 54
Count = 3
```

## Sets

### 17. Remove repeated numbers

Read integers into a set. Print the distinct numbers in ascending order, separated by spaces.

**Input**

```text
9 3 9 1 3 5
```

**Output**

```text
1 3 5 9
```

### 18. Count different cities

Read a line of single-word city names. Use a set to count different cities. The same city always has the same spelling and case.

**Input**

```text
Pune Surat Pune Kalol Surat
```

**Output**

```text
Cities = 3
```

### 19. Check a seat number

Read booked seat numbers into a set. Read a seat number on the next line. Print Booked if it is present or Available otherwise.

**Input**

```text
5 9 12 15
9
```

**Output**

```text
Booked
```

### 20. Count repeated scans

Read the barcode numbers scanned at a counter. Use a set to count scans after the first scan of each barcode. Three scans of one barcode count as two repeats.

**Input**

```text
10 20 10 10 30 20
```

**Output**

```text
Repeat scans = 3
```

### 21. Find common hobbies

Read two lines of lowercase, single-word hobbies, one line per person. Use sets to count how many different hobbies they share.

**Input**

```text
chess music cricket
music dance chess chess
```

**Output**

```text
Shared hobbies = 2
```

### 22. Combine two guest lists

Read two lines of guest IDs. Use sets to count how many different guests appear on either or both lists.

**Input**

```text
11 12 13 12
13 14 15
```

**Output**

```text
Guests = 5
```

### 23. Count library visitors

Read library card numbers recorded at the entrance. A reader may enter several times. Use a set to print how many different readers visited.

**Input**

```text
41 42 41 43 42 44 45
```

**Output**

```text
Readers = 5
```

### 24. Check a parcel

Read the parcel IDs ready for collection into a set. Read one parcel ID on the next line. Print Ready if it is present or Pending otherwise.

**Input**

```text
701 703 707 709
705
```

**Output**

```text
Pending
```

## Dictionaries

### 25. Look up a mark

Read space-separated student names on the first line and their marks on the second. Store each name and its corresponding integer value in a dictionary. Read a name on the third line. Print the mark for that name or Not found if the name is missing.

**Input**

```text
Riya Aman Neha
78 91 84
Neha
```

**Output**

```text
84
```

### 26. Check a product

Read space-separated product names on the first line and their prices on the second. Store each name and its corresponding integer value in a dictionary. Read a product name on the third line. Print its price or Not found if it is missing.

**Input**

```text
pen file bag
10 25 400
book
```

**Output**

```text
Not found
```

### 27. Update stock

Read space-separated product names on the first line and their stock quantities on the second. Store each name and its corresponding integer value in a dictionary. The third line contains an existing product name and the quantity received. Add it to the current stock and print the updated quantity for that product.

**Input**

```text
pen pencil eraser
8 12 5
pencil 6
```

**Output**

```text
pencil = 18
```

### 28. Find the top scorer

Read space-separated student names on the first line and their scores on the second. Store each name and its corresponding integer value in a dictionary. Print the name and score of the student with the highest score. Assume only one student has the highest score.

**Input**

```text
Ira Dev Noor
75 88 93
```

**Output**

```text
Name = Noor
Score = 93
```

### 29. Count word frequencies

Read lowercase words. Use a dictionary to count each word. Print each word and its count on a separate line in the order the words first appeared.

**Input**

```text
red blue red green blue red
```

**Output**

```text
red = 3
blue = 2
green = 1
```

### 30. Count votes

Read candidate names, one per vote, on the first line. Build a dictionary of vote counts. Read a candidate name on the next line. Print their vote count, including 0 if absent.

**Input**

```text
Asha Ravi Asha Mira Ravi Asha
Ravi
```

**Output**

```text
Votes = 2
```

## Tuples

### 31. Read the ends

Store a line of integers in a tuple. Print the first and last elements.

**Input**

```text
14 8 20 9
```

**Output**

```text
First = 14
Last = 9
```

### 32. Unpack a date

Read three integers representing day, month and year. Store them in a tuple, unpack it into three variables and print each value.

**Input**

```text
15 8 2026
```

**Output**

```text
Day = 15
Month = 8
Year = 2026
```

### 33. Slice a tuple

Read at least three integers into a tuple. Use slicing to print a tuple containing the first three values.

**Input**

```text
4 7 2 8 9
```

**Output**

```text
(4, 7, 2)
```

### 34. Count a size

Store shoe sizes in a tuple. Read a requested size on the next line and print how many pairs match it.

**Input**

```text
7 8 9 8 6 8
8
```

**Output**

```text
Pairs = 3
```

### 35. Find the first position

Store a line of integers in a tuple. Read a target on the next line. Print the first index of the target, starting from 0. Print -1 if it is missing.

**Input**

```text
20 40 60 40
40
```

**Output**

```text
Index = 1
```

### 36. Check delivery times

Store delivery times in minutes in a tuple. Print the shortest time and the number of deliveries that took that long.

**Input**

```text
32 25 29 25 31
```

**Output**

```text
Shortest time = 25
Deliveries = 2
```
