# **Assignment: Enhanced Object Literals (ES6)**

**Instructions:** Solve all the practical questions using JavaScript. Use the appropriate Enhanced Object Literal features wherever required.

## **1. What Are Enhanced Object Literals?**

**Q1.** Create a `book` object containing `title`, `author`, `price`, and `pages`. Use modern JavaScript object literal syntax to make the object clean and readable.

**Q2.** Create a function `createEmployee()` that accepts `name`, `age`, `department`, and `salary` as parameters and returns an employee object. Avoid unnecessary repetition while creating the object.

**Q3.** Create a function `createProduct()` that accepts product details and returns an object containing:

- Product information.
- A method to calculate the discount price.
- A dynamically generated property for storing the product's category-wise rating.

Use appropriate object literal features to make the function reusable.

## **2. Property Shorthand**

**Q1.** Create three variables: `name`, `age`, and `city`. Create a `student` object using property shorthand.

**Q2.** Create a function `createMobile()` that accepts `brand`, `model`, and `price` as parameters and returns an object using property shorthand.

**Q3.** Create a function `createEmployee()` that accepts `name`, `age`, `salary`, and `department`.

Return an object containing all these properties along with:

- `isPermanent` with a default value of `true`.
- `joiningYear` with the current year.
- `annualSalary` calculated from the monthly salary.

Use property shorthand wherever possible.

## **3. Method Shorthand**

**Q1.** Create a `calculator` object with two properties, `a` and `b`. Add a method `add()` that prints their sum using method shorthand.

**Q2.** Create a `student` object with `name`, `age`, and `marks`. Add the following methods using method shorthand:

- `showDetails()` – prints student details.
- `checkResult()` – prints `"Pass"` if marks are greater than or equal to 40, otherwise prints `"Fail"`.

**Q3.** Create a `bankAccount` object with the following properties:

- `accountHolder`
- `balance`
- `accountNumber`

Add the following methods using method shorthand:

- `deposit(amount)` – adds money to the balance.
- `withdraw(amount)` – subtracts money if sufficient balance is available.
- `checkBalance()` – displays the current balance.
- `transfer(amount, anotherAccount)` – transfers money to another account if sufficient balance is available.

Use `this` to access and update object properties.

## **4. Computed Property Names**

**Q1.** Given the following variable, create an object where its value becomes the property value.

```
const key = "marks";
```

Expected object:

```
{
  marks: 95
}
```

**Q2.** Given the following variables:

```
const subject1 = "Maths";
const subject2 = "Science";
const subject3 = "English";
```

Create a `studentMarks` object using computed property names to store the following marks:

- Maths: 90
- Science: 85
- English: 92

**Q3.** Create a function `createReport()` that accepts `studentName`, `year`, and `marks`.

The function should return an object containing:

- `name` – student name.
- `year` – examination year.
- A dynamic property named `marks_<year>` that stores the marks.
- A dynamic property named `result_<year>` that stores `"Pass"` or `"Fail"` (passing marks: 40).

Example:

```
createReport("Arjun", 2025, 85);
```

Expected object:

```
{
  name: "Arjun",
  year: 2025,
  marks_2025: 85,
  result_2025: "Pass"
}
```

## **5. Combining All Three Features**

**Q1.** Create a `student` object using:

- Property shorthand for `name` and `age`.
- Method shorthand for `showDetails()`.
- Computed property name to store marks under the key `"Maths"`.

**Q2.** Create a `product` object using:

- Property shorthand for `name`, `price`, and `quantity`.
- Method shorthand for `calculateTotal()` to calculate the total price.
- Computed property name to store the available stock count under a dynamically provided warehouse or store location.

**Q3.** Create a function `createEmployee()` that accepts `name`, `age`, `department`, `salary`, and `joiningYear`.

Return an object containing:

- All input details using property shorthand.
- A computed property named `experience_<joiningYear>` storing the number of years of experience.
- A method `showDetails()` that prints all employee details using `this`.
- A method `calculateBonus()` that returns 10% of the annual salary.

Use all three Enhanced Object Literal features together.

## **6. Practical Use Cases**

**Q1. Returning Objects from Functions**

Create a function `getStudent()` that declares `name`, `age`, and `branch` variables and returns an object containing these properties using property shorthand.

**Q2. Dynamic Form Fields**

Create a function `createFormData()` that accepts a field name and its value.

Return an object that stores the value using the given field name as a dynamic property.

Example:

```
createFormData("email", "student@gmail.com");
```

Expected output:

```
{
  email: "student@gmail.com"
}
```

**Q3. API Response Formatting**

Create a function `sendResponse(statusCode, data, message)` that returns an object containing:

- `statusCode`
- `data`
- `message`
- `timestamp` (current timestamp using `Date.now()`)
- A computed property named `"http_" + statusCode` storing a boolean (`true` if `statusCode < 400`, otherwise `false`).

Use property shorthand and computed property names.

