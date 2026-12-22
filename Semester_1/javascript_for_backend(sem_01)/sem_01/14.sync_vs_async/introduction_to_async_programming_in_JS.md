# Introduction to Asynchronous Programming in JavaScript
---
## 1. What is Synchronous Execution?

JavaScript executes code **synchronously by default**.

This means:
- Statements execute one after another.
- Each statement must finish before the next statement starts.
- JavaScript follows the order in which instructions are written.

**Example:**

```js
console.log("Step 1");
console.log("Step 2");
console.log("Step 3");
```

**Output:**

```text
Step 1
Step 2
Step 3
```

JavaScript executes the first statement, then the second, and finally the third.

## 2. What is Blocking Behaviour?

Blocking occurs when a task takes time to complete and prevents JavaScript from executing other code.

**Example:**

```js
console.log("Program started");

let start = Date.now();

while (Date.now() - start < 3000) {
  // Waiting for 3 seconds
}

console.log("Program ended");
```

**Output:**

```text
Program started

(3-second pause)

Program ended
```

**Explanation:**

- The `while` loop keeps running for 3 seconds.
- JavaScript cannot execute the next statement during this time.
- The program continues only after the loop finishes.

This is called **blocking behaviour**.

## 3. What is Asynchronous Execution?

Asynchronous execution allows JavaScript to start a time-consuming task and continue executing other code without waiting for that task to finish.

The result of the task is handled later when it is ready.

**Example:**

```js
console.log("Program started");

setTimeout(() => {
  console.log("Task completed");
}, 2000);

console.log("Program ended");
```

**Output:**

```text
Program started
Program ended
Task completed
```

**Explanation:**

1. JavaScript prints `"Program started"`.
2. `setTimeout()` schedules a callback to run after approximately 2 seconds.
3. JavaScript continues and prints `"Program ended"`.
4. After the timer expires, the callback becomes eligible to execute.
5. The callback runs when the JavaScript call stack is available.

**Important:** `setTimeout()` does not block JavaScript while waiting for the timer.

## 4. Synchronous vs Asynchronous Execution

| Synchronous | Asynchronous |
|---|---|
| Executes one statement after another. | Allows other code to execute while waiting for certain tasks. |
| Waits for the current operation to finish. | Does not block the main execution flow while waiting. |
| Long-running tasks can block execution. | Helps avoid blocking during waiting operations. |
| Example: Normal functions and loops. | Example: Timers, network requests and file operations. |

## 5. Why Do We Need Asynchronous Programming?

Imagine you are developing a website.

When a user clicks the Login button:

1. The website sends login details to the server.
2. The server checks the details.
3. The server sends a response.

This process may take some time.

If JavaScript waited synchronously for the server response, the website could become unresponsive.

With asynchronous programming:

- The request is started.
- JavaScript can continue handling other work.
- The response is processed when it arrives.

**Therefore, asynchronous programming helps us build responsive and efficient applications.**

## 6. Introduction to Asynchronous Features in JavaScript

JavaScript provides different features to work with asynchronous operations.

We will learn these concepts in detail in upcoming topics.

### A. setTimeout()

Executes a callback function after a specified delay.

```js
setTimeout(() => {
  console.log("Hello Students");
}, 2000);
```

The callback becomes eligible to execute after approximately 2 seconds.

### B. setInterval()

Executes a callback function repeatedly after a specified time interval.

```js
setInterval(() => {
  console.log("Hello Students");
}, 2000);
```

The callback runs approximately every 2 seconds until the interval is stopped.

### C. Promises

A Promise represents the eventual completion or failure of an asynchronous operation.

```js
const promise = new Promise((resolve, reject) => {
  resolve("Task completed");
});

promise.then((result) => {
  console.log(result);
});
```

**Output:**

```text
Task completed
```

### D. Async and Await

`async` and `await` make working with Promises easier and help write asynchronous code in a more readable way.

```js
async function getData() {
  const result = await Promise.resolve("Data received");

  console.log(result);
}

getData();
```

**Output:**

```text
Data received
```

## 7. Important Points to Remember

1. JavaScript executes normal code synchronously by default.
2. Synchronous code executes in sequence.
3. Blocking operations prevent other JavaScript code from running.
4. Asynchronous programming allows JavaScript to continue working while waiting for certain operations.
5. `setTimeout()` and `setInterval()` are commonly used timer APIs.
6. Promises represent the future result of an operation.
7. `async` and `await` help us work with Promises.

## 8. Summary

**Synchronous Programming:** Execute code one statement at a time, waiting for each operation to finish.

**Asynchronous Programming:** Start certain time-consuming operations and continue executing other code while waiting for their results.

Asynchronous programming is an important part of JavaScript because it helps us build responsive websites and scalable applications.


## 9. Practice Questions 

### 1. Synchronous Execution

**Q1.** Write a JavaScript program to print the following messages in the given order using `console.log()`:

```text
Wake up
Get ready
Go to college
Attend lecture
```

**Q2.** Create two functions, `greet()` and `welcome()`. Call them one after another and observe the order in which their messages are printed.

### 2. Blocking Behaviour

**Q1.** Write a program that prints `"Start"`, then uses a `while` loop to block execution for 5 seconds, and finally prints `"End"`.

**Q2.** Write a program using a `for` loop that prints numbers from 1 to 10. Observe whether the statement after the loop executes before or after all iterations are completed.

### 3. Asynchronous Execution

**Q1.** Write a program that prints `"Program Started"`, schedules a message `"Task Completed"` after 3 seconds using `setTimeout()`, and immediately prints `"Program Ended"`.

**Q2.** Write a program that schedules two different messages using `setTimeout()`:

- Print `"Hello Students"` after 2 seconds.
- Print `"Welcome to JavaScript"` after 4 seconds.

Observe the execution order.

### 4. Synchronous vs Asynchronous Execution

**Q1.** Write a program containing:

- Two `console.log()` statements.
- One `setTimeout()` with a delay of 2 seconds.
- Two more `console.log()` statements.

Observe the difference between synchronous and asynchronous execution.

**Q2.** Predict the output of the following code before executing it:

```js
console.log("A");

setTimeout(() => {
  console.log("B");
}, 2000);

console.log("C");

setTimeout(() => {
  console.log("D");
}, 1000);

console.log("E");
```

Write the correct output and explain why.

### 5. Need for Asynchronous Programming

**Q1.** Imagine you are developing a website where a user clicks a button to fetch student details from a server. Write a simple program using `setTimeout()` to simulate fetching student details after 3 seconds. Print `"Loading student details..."` immediately and display `"Student details received"` after the delay.

**Q2.** Create a simple program that simulates a food delivery process:

1. Print `"Order placed"`.
2. After 2 seconds, print `"Food is being prepared"`.
3. After another 3 seconds, print `"Food is ready for delivery"`.
4. Print `"You can continue using the application"` immediately after starting the process.

### 6. Asynchronous Features in JavaScript

**Q1. setTimeout()**

Write a program using `setTimeout()` to display `"Happy Coding!"` after 5 seconds.

**Q2. setInterval()**

Create a digital timer using `setInterval()` that:

- Starts counting from 1.
- Displays the count after every 1 second.
- Stops automatically when the count reaches 10 using `clearInterval()`.

**Q3. Promises**

Create a Promise that resolves with the message `"Registration Successful"`.

Use `.then()` to display the resolved message.

**Q4. Async and Await**

Create an asynchronous function named `getStudentData()`.

- Use `await` with `Promise.resolve()` to get `"Student data received"`.
- Display the result using `console.log()`.

### 7. Understanding Asynchronous Execution

**Q1.** Predict the output of the following code before executing it:

```js
console.log("Start");

setTimeout(() => {
  console.log("Task 1");
}, 2000);

console.log("Middle");

setTimeout(() => {
  console.log("Task 2");
}, 1000);

console.log("End");
```

Write the output in the correct order.

**Q2.** Create a program that uses all three of the following:

- A normal function.
- `setTimeout()`.
- `setInterval()`.

Print suitable messages from each and observe their execution order. Stop the interval after 3 executions.
