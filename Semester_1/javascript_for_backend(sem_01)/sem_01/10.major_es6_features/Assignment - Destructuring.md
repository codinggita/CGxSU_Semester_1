# **Destructuring in JavaScript (ES6) – Assignment**

**Instructions:** Solve all the following questions using JavaScript. Read each question carefully and write the required code wherever necessary.

## **1. Array Destructuring**

1. What is array destructuring in JavaScript? Why do we use it?
2. Predict the output of the following code:
   ```
   let employee = ["Riya", 25, "Developer"];

   let [name, age, role] = employee;

   console.log(name);
   console.log(age);
   console.log(role);
   ```
3. Find and correct the error in the following code:
   ```
   let colors = ["Red", "Green", "Blue"];

   let {first, second, third} = colors;

   console.log(first, second, third);
   ```
4. Create an array containing a product's name, price, and quantity. Use array destructuring to store these values in separate variables and print them.
5. Given an array of five programming languages, use array destructuring to extract the first three languages into separate variables. Display them.
6. Consider the following array:
   ```
   let employee = ["Karan", "IT", 25000, "Ahmedabad"];
   ```
   Use array destructuring to extract the employee's name, salary, and city into separate variables without directly accessing array indexes.
7. Create an array containing the details of a book: title, author, price, and publication year. Use array destructuring to extract all four values and display them in a meaningful sentence.

## **2. Skip Values in Array Destructuring**

1. How can we skip elements while using array destructuring? Explain with an example.
2. Predict the output:
   ```
   let numbers = [10, 20, 30, 40, 50];

   let [first, , third, , fifth] = numbers;

   console.log(first);
   console.log(third);
   console.log(fifth);
   ```
3. Find and correct the mistake in the following code to extract the first and third elements:
   ```
   let fruits = ["Apple", "Mango", "Orange"];

   let [first, third] = fruits;

   console.log(first);
   console.log(third);
   ```
4. Given the following array, extract only the first and fourth elements using destructuring:
   ```
   let subjects = ["Maths", "Science", "English", "Computer", "Physics"];
   ```
5. Given an array containing a person's name, age, gender, city, and profession, use destructuring to extract only the name, city, and profession.
6. Consider the following array:
   ```
   let details = ["Laptop", 45000, "Dell", 2, "Electronics"];
   ```
   Use destructuring to extract the product name, brand, and category. Skip the remaining values.
7. Create an array containing seven days of the week. Use destructuring to extract the first, third, fifth, and seventh days. Skip the remaining elements and display the extracted values.

## **3. Default Values in Array Destructuring**

1. What are default values in array destructuring? When are they used?
2. Predict the output:
   ```
   let employee = ["Amit"];

   let [name, department = "IT"] = employee;

   console.log(name);
   console.log(department);
   ```
3. Find and correct the mistake in the following code:
   ```
   let product = ["Mobile"];

   let [name, price = 15000] = product;

   console.log(name);
   console.log(price);
   ```
   The expected output for `price` is `15000`. Rewrite the code correctly.
4. Create an array containing only a person's name and use destructuring to extract their name, age, and city. Set default values of `20` for age and `"Surat"` for city.
5. Given the following array, use destructuring with default values for missing elements:
   ```
   let laptop = ["HP", 55000];

   // Extract brand, price, RAM and storage.
   // Default RAM = "8GB"
   // Default storage = "512GB"
   ```
6. Predict the output and explain why the default value is used only for the missing element:
   ```
   let data = ["JavaScript", undefined, null];

   let [language, version = "ES6", category = "Programming"] = data;

   console.log(language);
   console.log(version);
   console.log(category);
   ```
7. Create an array containing a student's name and marks. Use destructuring to extract the name, marks, and grade. If the grade is missing, assign `"Not Assigned"` as the default value. Display all three values.

## **4. Swap Variables Using Destructuring**

1. What is variable swapping? How can we swap two variables using array destructuring without using a third variable?
2. Predict the output:
   ```
   let x = 50;
   let y = 100;

   [x, y] = [y, x];

   console.log(x);
   console.log(y);
   ```
3. Find and correct the error in the following code to swap the values of `a` and `b`:
   ```
   let a = 15;
   let b = 25;

   [a, b] = [a, b];

   console.log(a, b);
   ```
4. Create two variables `firstName` and `lastName`. Swap their values using destructuring and display the updated values.
5. Given three variables `a`, `b`, and `c`, rotate their values using destructuring.

   Initial values:
   ```
   let a = 10;
   let b = 20;
   let c = 30;
   ```
   Expected values:
   ```
   a = 30
   b = 10
   c = 20
   ```
6. Consider the following code:
   ```
   let x = 5;
   let y = 10;
   let z = 15;
   ```
   Swap the values of `x` and `z` without changing the value of `y`. Do not use a third variable.
7. Create a JavaScript program with three variables storing the scores of three players. Rotate their scores so that:
   - Player 1 gets Player 3's score.
   - Player 2 gets Player 1's score.
   - Player 3 gets Player 2's score.

   Use destructuring and display the updated scores.

## **5. Rest Operator (**`...`**) in Array Destructuring**

1. What is the rest operator in array destructuring? Why do we use `...`?
2. Predict the output:
   ```
   let numbers = [5, 10, 15, 20, 25];

   let [first, second, ...remaining] = numbers;

   console.log(first);
   console.log(second);
   console.log(remaining);
   ```
3. Find and correct the error in the following code:
   ```
   let subjects = ["Maths", "English", "Science", "Computer"];

   let [...remaining, first] = subjects;

   console.log(first);
   console.log(remaining);
   ```
4. Given an array of six city names, use destructuring to extract the first two cities separately and store all remaining cities in another array.
5. Given the following array:
   ```
   let marks = [85, 90, 78, 92, 88, 95];
   ```
   Use destructuring to extract the first mark and the remaining marks into a separate array.
6. Create an array containing eight student names. Use destructuring to extract the first, second, and third students separately. Store all the remaining students in an array and display it.
7. Consider the following array:
   ```
   let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
   ```
   Use destructuring to:
   - Extract the first product as `mainProduct`.
   - Extract the second product as `secondaryProduct`.
   - Store all remaining products in `otherProducts`.

   Display all three variables.

## **6. Object Destructuring**

1. What is object destructuring in JavaScript? How is it different from array destructuring?
2. Predict the output:
   ```
   let car = {
       brand: "Toyota",
       model: "Fortuner",
       year: 2024
   };

   let { brand, model, year } = car;

   console.log(brand);
   console.log(model);
   console.log(year);
   ```
3. Find and correct the error in the following code:
   ```
   let employee = {
       name: "Rohan",
       salary: 35000,
       department: "Sales"
   };

   let { employeeName, salary, department } = employee;

   console.log(employeeName, salary, department);
   ```
4. Create an object `mobile` containing `brand`, `model`, `price`, and `color`. Use object destructuring to extract all the properties into separate variables and display them.
5. Given the following object, extract only `name` and `city` using object destructuring:
   ```
   let person = {
       name: "Neha",
       age: 22,
       city: "Vadodara",
       profession: "Designer",
       country: "India"
   };
   ```
6. Consider the following object:
   ```
   let course = {
       courseName: "Full Stack Development",
       duration: "6 Months",
       fees: 30000,
       mode: "Online"
   };
   ```
   Use object destructuring to extract `courseName`, `fees`, and `mode`. Do not follow the order in which the properties are written in the object.
7. Create an object `movie` containing `name`, `director`, `rating`, and `releaseYear`. Use object destructuring to extract the details and display them in a meaningful sentence.

## **7. Rename Variables in Object Destructuring**

1. What is variable renaming in object destructuring? Why do we use it?
2. Predict the output:
   ```
   let user = {
       name: "Dhruv",
       age: 24
   };

   let { name: userName, age: userAge } = user;

   console.log(userName);
   console.log(userAge);
   ```
3. Find and correct the error in the following code:
   ```
   let product = {
       name: "Keyboard",
       price: 1200
   };

   let { name: productName, price } = product;

   console.log(name);
   console.log(price);
   ```
4. Given the following object, extract `name` as `customerName` and `city` as `customerCity`:
   ```
   let customer = {
       name: "Priya",
       city: "Rajkot",
       age: 25
   };
   ```
5. Create an object `teacher` with properties `name`, `subject`, and `experience`. Use destructuring to rename them as `teacherName`, `subjectName`, and `yearsOfExperience`. Display the renamed variables.
6. Consider the following object:
   ```
   let laptop = {
       brand: "Lenovo",
       price: 65000,
       processor: "Intel i7",
       ram: "16GB"
   };
   ```
   Extract the properties using destructuring and rename them as `laptopBrand`, `laptopPrice`, `cpu`, and `memory`. Display the values.
7. Create two objects `student` and `teacher`. Both objects should contain a property named `name`. Use destructuring to extract their names into different variables (`studentName` and `teacherName`) and display both names.

## **8. Default Values in Object Destructuring**

1. What are default values in object destructuring? When does JavaScript use a default value?
2. Predict the output:
   ```
   let employee = {
       name: "Kunal"
   };

   let { name, salary = 25000 } = employee;

   console.log(name);
   console.log(salary);
   ```
3. Find and correct the mistake in the following code:
   ```
   let user = {
       username: "admin"
   };

   let { username, role = "User" } = user;

   console.log(username);
   console.log(role);
   ```
   The expected output for `role` is `"Admin"`.
4. Create an object `student` containing only `name` and `branch`. Use destructuring to extract `name`, `branch`, and `semester`. Set the default value of `semester` to `3`.
5. Given the following object, use destructuring with default values:
   ```
   let order = {
       product: "Headphones",
       quantity: 2
   };

   // Extract product, quantity and deliveryStatus.
   // Default deliveryStatus = "Pending"
   ```
6. Predict the output and explain the difference between a missing property and a property containing `null`.
   ```
   let user = {
       name: "Aarav",
       city: null
   };

   let { name, city = "Ahmedabad", country = "India" } = user;

   console.log(name);
   console.log(city);
   console.log(country);
   ```
7. Create an object `event` containing `eventName` and `location`. Use destructuring to extract `eventName`, `location`, `date`, and `organizer`. Set default values of `"Not Announced"` for `date` and `"College Committee"` for `organizer`. Display all four details.

## **9. Nested Object Destructuring**

1. What is nested object destructuring? Why do we use it when working with nested objects?
2. Predict the output:
   ```
   let employee = {
       name: "Mehul",
       address: {
           city: "Surat",
           state: "Gujarat"
       }
   };

   let { address: { city, state } } = employee;

   console.log(city);
   console.log(state);
   ```
3. Find and correct the error in the following code:
   ```
   let company = {
       name: "Tech Solutions",
       location: {
           city: "Pune",
           country: "India"
       }
   };

   let { location: city } = company;

   console.log(city);
   ```
   The expected output should be `Pune`.
4. Given the following object, use nested destructuring to extract the employee's street and city:
   ```
   let employee = {
       name: "Ravi",
       address: {
           street: "MG Road",
           city: "Ahmedabad"
       }
   };
   ```
5. Create an object `school` containing:
   - `schoolName`
   - `principal` object with `name` and `experience`
   - `location` object with `city` and `state`

   Use nested destructuring to extract and display the principal's name and school's city.
6. Consider the following object:
   ```
   let product = {
       name: "Smart TV",
       specifications: {
           screen: "55 inches",
           resolution: "4K",
           connectivity: {
               wifi: true,
               bluetooth: true
           }
       }
   };
   ```
   Use nested destructuring to extract `name`, `screen`, `resolution`, `wifi`, and `bluetooth` into separate variables. Display them.
7. Create an object `college` containing `collegeName`, `department`, and `contact`. The `department` object should contain `departmentName` and `hod`. The `contact` object should contain `email` and `phone`.

   Use nested destructuring to extract all the details into separate variables and display them.

## **10. Destructuring in Function Parameters**

1. What is destructuring in function parameters? Why is it useful when passing objects to functions?
2. Predict the output:
   ```
   function display({ name, city }) {
       console.log(`${name} lives in ${city}`);
   }

   display({
       name: "Ishita",
       city: "Mumbai"
   });
   ```
3. Find and correct the error in the following code:
   ```
   function showProduct({ name, price }) {
       console.log(name);
       console.log(price);
   }

   showProduct("Laptop", 50000);
   ```
   The function should display `Laptop` and `50000`.
4. Create a function `showEmployee()` that accepts an object containing `name`, `department`, and `salary` as parameters. Use destructuring directly in the function parameters and display all the details.
5. Create a function `displayBook()` that accepts an object containing `title`, `author`, and `price`. Use parameter destructuring to display the book details.
6. Consider the following function:
   ```
   function calculateBill({ price, quantity, discount }) {
       // Write your code here
   }
   ```
   Complete the function using parameter destructuring. Calculate the final bill amount after subtracting the discount.

   Call the function with an object containing all three properties.
7. Create a function `displayStudent()` that accepts a student object containing `name`, `branch`, and a nested `address` object with `city` and `state`.

   Use nested destructuring directly in the function parameters to display the student's name, branch, city, and state.

**Note:** Students should write complete JavaScript code for programming questions and mention the output wherever required.
