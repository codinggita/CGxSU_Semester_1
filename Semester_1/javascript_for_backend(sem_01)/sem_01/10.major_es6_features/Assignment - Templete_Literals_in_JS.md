# **Template Literals – Assignment**

**Instructions:** Solve all the following questions using JavaScript. Read each question carefully and write the required code wherever necessary.

## **1. Insert Variables (Interpolation)**

1. What is the purpose of `${}` in template literals? Explain with a simple example.
2. Predict the output of the following code:
   ```
   let firstName = "Rahul";
   let city = "Ahmedabad";

   console.log(`My name is ${firstName} and I live in ${city}.`);
   ```
3. Find and correct the error in the following code:
   ```
   let product = "Laptop";
   let price = 45000;

   let message = "The ${product} costs Rs. ${price}";
   console.log(message);
   ```
4. Create variables `studentName`, `collegeName`, and `semester`. Use template literals to print the following message:

   `My name is Priya. I study at ABC College in semester 2.`
5. Create variables `movieName`, `actor`, and `releaseYear`. Print a sentence using all three variables inside a template literal.
6. What is the difference between the following two statements? Explain why their outputs are different.
   ```
   let name = "Amit";

   console.log(`Hello ${name}`);
   console.log(`Hello name`);
   ```
7. Create variables `itemName`, `quantity`, and `price`. Calculate the total amount and print the following message using a template literal:

   `You purchased 3 notebooks at Rs. 50 each. Total amount: Rs. 150.`

## **2. Insert Expressions**

1. What is an expression in JavaScript? How can we use an expression inside `${}`?
2. Predict the output:
   ```
   let x = 15;
   let y = 5;

   console.log(`Addition: ${x + y}`);
   console.log(`Division: ${x / y}`);
   console.log(`Remainder: ${x % y}`);
   ```
3. Predict the output of the following code:
   ```
   let a = 12;
   let b = 8;

   console.log(`Result: ${a + b * 2}`);
   console.log(`Result: ${(a + b) * 2}`);
   ```
4. Create two variables `length` and `width`. Print the area and perimeter of a rectangle using template literals. Perform the calculations directly inside `${}`.
5. Create variables `principal`, `rate`, and `time`. Calculate simple interest using the formula:

   `SI = (Principal × Rate × Time) / 100`

   Print the result using a template literal.
6. Find and correct the error in the following code:
   ```
   let num1 = 20;
   let num2 = 10;

   console.log(`Average: ${num1 + num2 / 2}`);
   ```
   The expected output is `Average: 15`.
7. Create variables `totalMarks` and `totalSubjects`. Calculate the average marks and print the following message using a template literal:

   `You scored an average of 85 marks.`

## **3. Multiline Strings**

1. What is a multiline string? How do template literals make it easier to create multiline strings?
2. Predict the output of the following code:
   ```
   let message = `
   JavaScript
   Python
   Java
   `;

   console.log(message);
   ```
3. Find and correct the error in the following code to print the message on three separate lines:
   ```
   let details = "Name: Riya
   Age: 20
   Course: B.Tech";

   console.log(details);
   ```
4. Create a multiline string using template literals to display the following details:
   ```
   Employee Details
   Name: Karan
   Department: Development
   Salary: 30000
   ```
5. Create a multiline string to display a restaurant menu containing at least four food items with their prices.
6. Write a JavaScript program that stores a university notice in a multiline string and displays it in the following format:
   ```
   IMPORTANT NOTICE
   ----------------
   Examination starts from 15 January.
   Students must carry their ID cards.
   Report 30 minutes before the exam.
   ```
7. Create a multiline string for an invoice containing customer details, product details, quantity, price, and total amount. Store the values in separate variables and display them using template literals.

## **4. HTML Templates**

1. What are HTML templates in JavaScript? Why are template literals useful when creating HTML content dynamically?
2. Predict the output of the following code:
   ```
   let product = "Smartphone";
   let price = 25000;

   let html = `
   <div>
       <h2>${product}</h2>
       <p>Price: Rs. ${price}</p>
   </div>
   `;

   console.log(html);
   ```
3. Find and correct the mistake in the following code:
   ```
   let course = "Full Stack Development";
   let duration = "6 Months";

   let card = "
   <div>
       <h2>${course}</h2>
       <p>${duration}</p>
   </div>
   ";

   console.log(card);
   ```
4. Create an HTML template for a book card using JavaScript variables `bookName`, `author`, and `price`. Display all three details using appropriate HTML tags.
5. Create an HTML template for a restaurant menu item using the variables `dishName`, `category`, and `price`. Display the information inside a `div` element.
6. Create an HTML template for an employee profile using the variables `employeeName`, `designation`, `department`, and `experience`. Use appropriate HTML elements such as `h2`, `p`, and `span`.
7. Create an HTML template for a shopping product card using the variables `productName`, `price`, `discount`, and `stockStatus`. Display the product details and calculate the discounted price directly inside the template literal.

## **5. Ternary Operator Inside Template Literals**

1. What is the purpose of using a ternary operator inside `${}`? Explain with a simple example.
2. Predict the output:
   ```
   let age = 17;

   console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);
   ```
3. Predict the output of the following code:
   ```
   let temperature = 38;

   let message = `Weather: ${
       temperature > 40 ? "Very Hot" :
       temperature >= 30 ? "Hot" : "Pleasant"
   }`;

   console.log(message);
   ```
4. Create a variable `balance`. Use a ternary operator inside a template literal to display `"Sufficient Balance"` if the balance is greater than or equal to 500, otherwise display `"Low Balance"`.
5. Create a variable `attendance`. Display `"Eligible for Exam"` if attendance is at least 75%, otherwise display `"Not Eligible"` using a template literal and ternary operator.
6. Create a variable `number`. Use a nested ternary operator inside a template literal to display whether the number is positive, negative, or zero.
7. Create variables `marks` and `studentName`. Use a nested ternary operator inside a template literal to display the student's result according to the following conditions:
   - Marks greater than or equal to 90: Excellent
   - Marks greater than or equal to 75: Very Good
   - Marks greater than or equal to 50: Pass
   - Otherwise: Fail

## **6. Objects & Arrays Inside Template Literals**

1. How can we access object properties and array elements inside a template literal? Explain with examples.
2. Predict the output:
   ```
   let employee = {
       name: "Meera",
       department: "HR"
   };

   console.log(`Employee: ${employee.name}`);
   console.log(`Department: ${employee.department}`);
   ```
3. Predict the output of the following code:
   ```
   let colors = ["Red", "Blue", "Green"];

   console.log(`First Color: ${colors[0]}`);
   console.log(`Last Color: ${colors[colors.length - 1]}`);
   ```
4. Create an object `car` with properties `brand`, `model`, and `year`. Display all its details in a single sentence using a template literal.
5. Create an array containing five city names. Use a template literal and the `join()` method to display them in the following format:

   `My favourite cities are Delhi, Mumbai, Pune, Surat and Jaipur.`
6. Create an object `order` containing `customerName`, `product`, and `quantity`. Print an order summary using a template literal. Calculate the total price using the product price and quantity.
7. Create an array of three student objects. Each object should contain `name`, `branch`, and `marks`. Use a template literal to display the details of the second student in the following format:
   ```
   Student Name: Ananya
   Branch: IT
   Marks: 88
   ```

## **7. Common Mistakes in Template Literals**

1. Which symbol is used to create template literals in JavaScript? Why can't we use single or double quotes for interpolation?
2. Predict the output:
   ```
   let name = "Rohit";

   console.log(`Hello name`);
   console.log(`Hello ${name}`);
   ```
3. Find and correct the errors in the following code:
   ```
   let price = 500;

   console.log("The price is ${price}");
   ```
4. Write the correct syntax to insert a variable named `courseName` into a template literal.
5. Find and correct all the mistakes in the following code:
   ```
   let name = "Sneha";
   let age = 21;

   let message = "My name is ${name}
   I am ${age} years old.";

   console.log(message);
   ```
6. A student writes the following code but expects the output to be `Total: 100`.
   ```
   let a = 40;
   let b = 60;

   console.log(`Total: a + b`);
   ```
   Identify the mistake and rewrite the correct statement.
7. Write a JavaScript program using template literals to display the following output. Make sure that you use backticks, variable interpolation, and expressions correctly.
   ```
   Product: Headphones
   Quantity: 2
   Price per item: Rs. 1500
   Total Amount: Rs. 3000
   ```
