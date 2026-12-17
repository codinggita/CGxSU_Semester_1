# Assignment: CSV and JSON File Handling in Python

## Easy Questions

### 1. Read Student Records from a CSV File

**Problem statement:** Read `students.csv` and print each student's name and marks. Do not print the header.

**Input (`students.csv`):**
```csv
name,marks
Rahul,85
Priya,92
Amit,76
```
**Expected output:**
```text
Rahul: 85
Priya: 92
Amit: 76
```

### 2. Create a CSV File

**Problem statement:** Write the given product records into `products.csv`, including the header.

**Input:**
```python
products = [["Pen", 10], ["Notebook", 50], ["Pencil", 5]]
```
**Expected output (`products.csv`):**
```csv
name,price
Pen,10
Notebook,50
Pencil,5
```

### 3. Append an Employee to a CSV File

**Problem statement:** Append the given employee record to `employees.csv` without removing existing records or repeating the header.

**Input (`employees.csv`):**
```csv
id,name
101,Ravi
102,Neha
```
**New record:**
```python
[103, "Amit"]
```
**Expected output (`employees.csv`):**
```csv
id,name
101,Ravi
102,Neha
103,Amit
```

### 4. Read a JSON Dictionary

**Problem statement:** Read `student.json` and display the student's name, age and course.

**Input (`student.json`):**
```json
{"name": "Priya", "age": 19, "course": "Python"}
```
**Expected output:**
```text
Name: Priya
Age: 19
Course: Python
```

### 5. Create a JSON File

**Problem statement:** Store the given Python dictionary in `profile.json` using readable indentation.

**Input:**
```python
profile = {"name": "Ravi", "skills": ["Python", "Git"], "active": True}
```
**Expected output (`profile.json`):**
```json
{
    "name": "Ravi",
    "skills": [
        "Python",
        "Git"
    ],
    "active": true
}
```

## Intermediate Questions

### 6. Calculate Total and Average Marks from CSV

**Problem statement:** Read the marks from `marks.csv` and calculate the total and average. Display the average to two decimal places. If there are no student records, print `No records found`.

**Input (`marks.csv`):**
```csv
name,marks
Ravi,80
Neha,90
Amit,70
```
**Expected output:**
```text
Total: 240
Average: 80.00
```

### 7. Filter Passed Students into a New CSV File

**Problem statement:** Read `students.csv` and write students with marks greater than or equal to 40 into `passed.csv`. Include the header even if nobody passes.

**Input (`students.csv`):**
```csv
name,marks
Ravi,35
Neha,90
Amit,40
Priya,65
```
**Expected output (`passed.csv`):**
```csv
name,marks
Neha,90
Amit,40
Priya,65
```

### 8. Search for a Product in a CSV File

**Problem statement:** Accept a product name and search `products.csv` without considering letter case. Display its price. Print `Product not found` if no match exists. Product names are unique.

**Input (`products.csv`):**
```csv
name,price
Pen,10
Notebook,50
Bag,500
```
**User input:**
```text
notebook
```
**Expected output:**
```text
Notebook: 50
```

### 9. Find the Highest Scoring Student from JSON

**Problem statement:** Read the list of student dictionaries in `students.json`. Display every student tied for the highest marks, in original order. For an empty list, print `No students found`.

**Input (`students.json`):**
```json
[
    {"name": "Ravi", "marks": 85},
    {"name": "Neha", "marks": 95},
    {"name": "Amit", "marks": 95}
]
```
**Expected output:**
```text
Neha: 95
Amit: 95
```

### 10. Update a JSON Record

**Problem statement:** Read `inventory.json`, accept a product ID and new quantity, update the matching product and save the complete list back to the same file. If the ID does not exist, print `Product not found` and leave the file unchanged. IDs are unique and quantities are non-negative integers.

**Input (`inventory.json`):**
```json
[
    {"id": 101, "name": "Pen", "quantity": 20},
    {"id": 102, "name": "Book", "quantity": 10}
]
```
**User input:**
```text
102
15
```
**Expected output (`inventory.json`):**
```json
[
    {"id": 101, "name": "Pen", "quantity": 20},
    {"id": 102, "name": "Book", "quantity": 15}
]
```

## Challenging Questions

### 11. Convert CSV to JSON

**Problem statement:** Convert every record from `students.csv` into a dictionary and save the list of dictionaries in `students.json`. Store marks as integers, not strings. A header-only CSV should produce an empty JSON list.

**Input (`students.csv`):**
```csv
name,marks
Ravi,85
Neha,92
```
**Expected output (`students.json`):**
```json
[
    {"name": "Ravi", "marks": 85},
    {"name": "Neha", "marks": 92}
]
```

### 12. Convert JSON to CSV

**Problem statement:** Read `employees.json` and create `employees.csv` with the columns `id,name,department` in that order. Preserve the order of records and include the header even for an empty JSON list.

**Input (`employees.json`):**
```json
[
    {"id": 101, "name": "Ravi", "department": "IT"},
    {"id": 102, "name": "Neha", "department": "HR"}
]
```
**Expected output (`employees.csv`):**
```csv
id,name,department
101,Ravi,IT
102,Neha,HR
```

### 13. Generate a Department-wise Salary Summary

**Problem statement:** Read `employees.csv` and calculate the employee count and total salary for each department. Save the summary in `summary.json`, using department names as dictionary keys and numeric values for counts and salaries.

**Input (`employees.csv`):**
```csv
name,department,salary
Ravi,IT,30000
Neha,HR,25000
Amit,IT,40000
Priya,HR,35000
```
**Expected output (`summary.json`):**
```json
{
    "IT": {"count": 2, "total_salary": 70000},
    "HR": {"count": 2, "total_salary": 60000}
}
```

### 14. Generate a Student Result Report

**Problem statement:** Read `results.json`. Calculate each student's total, average and result. A student passes only if every subject has marks greater than or equal to 40. Write the report to `report.csv` with averages formatted to two decimal places. Each student has at least one subject.

**Input (`results.json`):**
```json
[
    {"name": "Ravi", "marks": {"Python": 80, "Git": 70}},
    {"name": "Neha", "marks": {"Python": 95, "Git": 85}},
    {"name": "Amit", "marks": {"Python": 35, "Git": 75}}
]
```
**Expected output (`report.csv`):**
```csv
name,total,average,result
Ravi,150,75.00,Pass
Neha,180,90.00,Pass
Amit,110,55.00,Fail
```

### 15. Generate a Product-wise Sales Report

**Problem statement:** Read product prices from `products.json` and sales records from `sales.csv`. Calculate the total quantity sold and total revenue for each product appearing in the sales file. Save the result in `sales_report.json`, including the overall revenue. All sales contain valid product IDs and positive integer quantities.

**Input (`products.json`):**
```json
{
    "P101": {"name": "Pen", "price": 10},
    "P102": {"name": "Notebook", "price": 50}
}
```
**Input (`sales.csv`):**
```csv
product_id,quantity
P101,3
P102,2
P101,5
```
**Expected output (`sales_report.json`):**
```json
{
    "products": {
        "P101": {"name": "Pen", "quantity_sold": 8, "revenue": 80},
        "P102": {"name": "Notebook", "quantity_sold": 2, "revenue": 100}
    },
    "total_revenue": 180
}
```
