# Python – Errors and Exception Handling

## 5.7 Errors and Exceptions

An error is a problem in a program that prevents it from running correctly or producing the expected result. Python errors can be understood in three main categories: syntax errors, runtime errors and logical errors.

### 5.7.1 Syntax Errors

**Definition:** A syntax error occurs when code does not follow Python's grammar rules. Python normally checks the syntax of a script before executing it.

Example: missing colon

```python
if 10 > 5
    print("Greater")
```

Error (the exact wording can vary by Python version):

```text
SyntaxError: expected ':'
```

Correct code:

```python
if 10 > 5:
    print("Greater")
```

Output: `Greater`

Example: incorrect indentation

```python
if True:
print("Hello")
```

Error: `IndentationError` (a type of syntax error).

Other common mistakes include missing quotation marks, unmatched brackets and invalid assignment syntax.

**Important:** Even a print statement placed before a syntax error in the same script normally does not execute, because the script cannot be compiled successfully. An ordinary `try` block cannot catch invalid syntax in that same script.

### 5.7.2 Runtime Errors

**Definition:** A runtime error occurs while a syntactically valid program is executing. In Python, many runtime errors are reported as exceptions.

```python
print("Start")
print(10 / 0)
print("End")
```

Output:

```text
Start
ZeroDivisionError: division by zero
```

The last print statement does not execute because the exception is not handled.

Another example:

```python
number = int("hello")
```

Error: `ValueError`, because the string cannot be converted into an integer.

**Note:** Runtime error is a general category. `RuntimeError` is also the name of a specific Python exception type; they are not the same thing.

### 5.7.3 Logical Errors

**Definition:** A logical error occurs when the program runs but produces an incorrect result because the logic is wrong.

```python
length = 10
width = 5
area = length + width
print(area)
```

Output: `15` (incorrect).

Correct code:

```python
area = length * width
print(area)
```

Output: `50`.

Python does not automatically know that the formula is wrong. Use test cases, dry runs and expected results to identify logical errors.

| Error category | When it occurs | Example |
|---|---|---|
| Syntax | Before normal script execution | Missing colon |
| Runtime | During execution | Division by zero |
| Logical | Program runs but result is wrong | Incorrect formula |

### 5.7.4 Understanding Exceptions

**Definition:** An exception is an object that represents an abnormal condition during execution. When an exception is raised, Python stops the normal flow and looks for a matching exception handler. If no handler is found, the program normally terminates and displays a traceback.

Common built-in exceptions:

| Exception | Example | Reason |
|---|---|---|
| ZeroDivisionError | `10 / 0` | Division by zero |
| ValueError | `int("abc")` | Valid argument type, invalid value |
| TypeError | `10 + "5"` | Incompatible types |
| NameError | `print(unknown)` | Name is not defined |
| IndexError | `[10, 20][5]` | List index is out of range |
| KeyError | `{"name": "Ravi"}["age"]` | Dictionary key is missing |
| FileNotFoundError | `open("missing.txt", "r")` | File does not exist (assuming that path is absent) |
| PermissionError | Opening a protected file | Insufficient permissions |

Run each example separately. Otherwise, the first unhandled exception stops the script.

### 5.7.5 Reading Error Messages

A traceback shows where an exception occurred and the sequence of function calls leading to it.

Suppose `main.py` contains:

```python
def divide(a, b):
    return a / b

print(divide(10, 0))
```

Illustrative traceback (paths and formatting vary):

```text
Traceback (most recent call last):
  File "main.py", line 4, in <module>
    print(divide(10, 0))
  File "main.py", line 2, in divide
    return a / b
ZeroDivisionError: division by zero
```

Read the last line first: `ZeroDivisionError` is the exception type; `division by zero` is the message. The preceding frame points to line 2, where the error occurred. Line 4 shows where the function was called. `<module>` means code at the top level of the script.

To fix it, inspect the values of `a` and `b`, then decide how zero should be handled.

## 5.8 Exception Handling

**Definition:** Exception handling is a mechanism for responding to exceptions without allowing an expected failure to terminate the program unnecessarily.

### 5.8.1 try

The `try` keyword introduces a block containing operations that may raise an exception. Python executes its statements in order. If an exception occurs, the remaining statements in that block are skipped.

A `try` block cannot stand alone: it needs an `except` or `finally` clause. We first learn it together with `except`.

### 5.8.2 except

The `except` keyword introduces a handler that runs when an exception matching the specified type occurs inside the `try` block.

Syntax:

```python
try:
    # Code that may raise an exception
    pass
except ValueError:
    # Code to handle ValueError
    pass
```

`pass` is a placeholder that performs no operation.

Example:

```python
try:
    number = int(input("Enter a number: "))
    print(number * 2)
except ValueError:
    print("Please enter a valid integer.")

print("Program finished")
```

Input: `5`

```text
10
Program finished
```

Input: `abc`

```text
Please enter a valid integer.
Program finished
```

Input: `2.5` also produces the invalid integer message. Input `-5` is valid and prints `-10`.

#### Execution flow

- No exception: the try block completes; the except block is skipped.
- Matching exception: the remaining try statements are skipped; the handler runs.
- Non-matching exception: it propagates to an outer handler, or terminates the program if unhandled.

#### Accessing the exception message using `as`

`except ExceptionType as variable:` assigns the caught exception object to a variable for use inside the handler. Printing it displays its message.

```python
try:
    print(10 / 0)
except ZeroDivisionError as error:
    print(error)
```

Output: `division by zero`.

The name `error` is chosen by the programmer; it is not a keyword.

### 5.8.3 Multiple Exceptions

A try block may contain operations that raise different exception types. Use separate handlers when each error needs a different response.

```python
try:
    a = int(input("Enter first number: "))
    b = int(input("Enter second number: "))
    print(a / b)
except ValueError:
    print("Enter integers only.")
except ZeroDivisionError:
    print("Cannot divide by zero.")
```

| Inputs | Output (excluding prompts) |
|---|---|
| 10, 2 | 5.0 |
| 10, 0 | Cannot divide by zero. |
| 10, abc | Enter integers only. |

Only the first matching handler runs for an exception. If the first input is invalid, the second input is not requested.

#### Handling multiple types in one except block

A tuple of exception types can be used when the response should be the same for each type.

```python
try:
    number = int(input("Enter a number: "))
    print(100 / number)
except (ValueError, ZeroDivisionError):
    print("Enter a valid non-zero integer.")
```

Input `4` prints `25.0`; input `0` or `abc` prints the error message.

#### General exception handler

`Exception` is the common parent class of most ordinary Python exceptions. It can catch many types of errors, but specific handlers are preferred when the expected error is known.

```python
try:
    print(10 / 0)
except Exception as error:
    print("Error:", error)
```

Output: `Error: division by zero`.

Place specific handlers before general handlers. Otherwise, the general handler may catch the error first. Avoid bare `except:` because it also catches special exceptions such as KeyboardInterrupt, which normally allows users to stop a program.

### 5.8.4 else

The `else` block runs when the try block completes normally without raising an exception. It is useful for operations that should happen only after successful execution.

Syntax:

```python
try:
    # Risky operation
    pass
except ValueError:
    # Handle error
    pass
else:
    # Success operation
    pass
```

Example:

```python
try:
    marks = int(input("Enter marks: "))
except ValueError:
    print("Invalid marks format")
else:
    print("Marks entered:", marks)
```

Input `80` prints `Marks entered: 80`. Input `abc` prints `Invalid marks format`.

Note that `-5` is a valid integer, so this example accepts it. Range validation is introduced in section 5.9.

An exception raised inside `else` is not caught by the preceding except clauses. Keep only the operations you intend to handle inside `try`.

### 5.8.5 finally

The `finally` block executes when control leaves the try statement during normal Python execution, whether an exception occurs or not. It is commonly used for cleanup.

```python
try:
    number = int(input("Enter a number: "))
    print(100 / number)
except ValueError:
    print("Invalid number")
except ZeroDivisionError:
    print("Cannot divide by zero")
finally:
    print("Operation completed")
```

Input `5`:

```text
20.0
Operation completed
```

Input `0`:

```text
Cannot divide by zero
Operation completed
```

Input `abc`:

```text
Invalid number
Operation completed
```

If an exception is not handled, finally still runs before that exception propagates. Forced process termination or power failure can prevent cleanup; finally is not a guarantee against external interruption.

#### File handling example

Assume `students.txt` contains `Ravi` followed by a newline.

```python
file = open("students.txt", "r", encoding="utf-8")
try:
    print(file.read())
finally:
    file.close()
```

The file is closed even if reading raises an exception. If opening fails, execution never enters the try block. For ordinary file handling, the previously learned `with open()` is simpler:

```python
try:
    with open("students.txt", "r", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("Student file not found")
```

The context manager automatically closes the file if it was successfully opened. If the file is absent, the handler prints `Student file not found`.

#### Combining try, except, else and finally

```python
try:
    number = int(input("Enter a number: "))
    result = 100 / number
except ValueError:
    print("Invalid input")
except ZeroDivisionError:
    print("Cannot divide by zero")
else:
    print("Result:", result)
finally:
    print("Finished")
```

| Input | Output (in order, excluding prompt) |
|---|---|
| 4 | Result: 25.0; Finished |
| 0 | Cannot divide by zero; Finished |
| abc | Invalid input; Finished |

| Keyword | Purpose |
|---|---|
| try | Execute potentially failing code |
| except | Handle matching exceptions |
| else | Execute after successful try completion |
| finally | Perform cleanup when leaving the statement |

The order is try, except, else, finally. The else clause requires at least one except clause. A try-finally statement without except is also valid.

## 5.9 Raising Exceptions

### 5.9.1 raise

**Definition:** The `raise` keyword explicitly triggers an exception. Python raises exceptions automatically for invalid operations, but programmers can also raise them when application rules are violated.

Syntax:

```python
raise ValueError("Custom error message")
```

`ValueError("Custom error message")` creates an exception object with a message. `raise` triggers that exception and stops normal execution at that point.

Example:

```python
age = -5
if age < 0:
    raise ValueError("Age cannot be negative")
print(age)
```

Error: `ValueError: Age cannot be negative`. The print statement is not executed.

### 5.9.2 Raising Exceptions

#### Validating student marks

```python
def validate_marks(marks):
    if marks < 0 or marks > 100:
        raise ValueError("Marks must be between 0 and 100")
    return marks

try:
    marks = int(input("Enter marks: "))
    print(validate_marks(marks))
except ValueError as error:
    print(error)
```

| Input | Output (excluding prompt) |
|---|---|
| 85 | 85 |
| 0 | 0 |
| 100 | 100 |
| -1 | Marks must be between 0 and 100 |
| 101 | Marks must be between 0 and 100 |
| abc | invalid literal for int() with base 10: 'abc' |

Both int conversion and the validation function can raise ValueError. The handler catches either one. Raising an exception inside a function can be useful because the calling code decides how to respond.

#### raise versus print versus return

| Operation | Behavior |
|---|---|
| print | Displays a message; normal execution continues |
| return | Ends the current function and optionally returns a value |
| raise | Interrupts normal execution and searches for an exception handler |

#### Re-raising an exception

A plain `raise` inside an active exception handler raises the same exception again. This is useful when the handler needs to report the problem but cannot resolve it.

```python
try:
    print(10 / 0)
except ZeroDivisionError:
    print("Division failed")
    raise
```

Output: `Division failed`, followed by a traceback ending in `ZeroDivisionError: division by zero`.

A plain raise without an active exception produces `RuntimeError: No active exception to reraise`.

### 5.9.3 Raising Exceptions with Custom Messages

Python allows us to provide our own error messages using built-in exceptions. This does not create a new exception type.

```python
def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("Amount must be positive")
    if amount > balance:
        raise ValueError("Insufficient balance")
    return balance - amount

try:
    remaining = withdraw(1000, 1500)
    print("Remaining balance:", remaining)
except ValueError as error:
    print(error)
```

Output: `Insufficient balance`.

| Balance | Amount | Output |
|---|---|---|
| 1000 | 300 | Remaining balance: 700 |
| 1000 | 1000 | Remaining balance: 0 |
| 1000 | 1500 | Insufficient balance |
| 1000 | 0 | Amount must be positive |
| 1000 | -50 | Amount must be positive |

### Common mistakes and important points

- Catching the wrong exception type does not handle the actual error.
- Do not silently ignore errors using an empty handler with pass unless ignoring that error is intentional.
- Exception handling does not automatically correct logical errors.
- A handler does not restart the try block automatically.
- Variables assigned after a failing operation may never be created. Use else for success-dependent operations.
- Do not put unrelated code inside a try block merely to suppress all errors.
- Raise exceptions, not strings. `raise "Invalid input"` causes TypeError.
- Use a built-in exception that describes the problem well.
- The examples are independent unless explicitly stated. Run them separately, especially examples that intentionally raise unhandled exceptions.
