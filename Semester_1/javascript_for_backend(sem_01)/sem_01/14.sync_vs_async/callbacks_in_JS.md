# Callbacks in JavaScript  
---
### 1. What is a Callback?
A **callback** is a function that is passed as an argument to another function and is executed **later** (after some work is done).

Simple idea:  
“When you finish this task, **call this function**.”

---

### 2. Why Do We Use Callbacks?
JavaScript is single-threaded. Callbacks help us handle **asynchronous** tasks without blocking the rest of the code.

Common uses:
- `setTimeout` / `setInterval`
- Event listeners (`addEventListener`)
- Array methods (`forEach`, `map`, `filter`)
- Older ways of handling API calls / file reading

---

### 3. Basic Example

```js
function greet(name, callback) {
  console.log("Hello " + name);
  callback();   // calling the callback function
}

function sayBye() {
  console.log("Goodbye!");
}

greet("Alex", sayBye);
```

**Output:**
```
Hello Alex
Goodbye!
```

Here, `sayBye` is the **callback**.

---

### 4. Types of Callbacks

#### A. Synchronous Callbacks
The callback is executed **immediately** (or almost immediately) during the execution of the higher-order function.

**Examples:**
- Array methods: `forEach`, `map`, `filter`, `reduce`, `find`
- `Array.sort()`

```js
const numbers = [1, 2, 3, 4];

numbers.forEach(function(num) {
  console.log(num * 2); // This runs immediately for each element
});
```

#### B. Asynchronous Callbacks
The callback is executed **later**, after some asynchronous operation finishes.

**Examples:**
- `setTimeout` / `setInterval`
- Event listeners (`addEventListener`)
- Node.js file system methods (`fs.readFile`)
- Database queries (older style)

```js
console.log("Start");

setTimeout(function() {
  console.log("This runs after 2 seconds");
}, 2000);

console.log("End");
```

**Output:**
```
Start
End
This runs after 2 seconds
```

---

### 5. Higher-Order Functions

A function that takes another function as an argument (or returns a function) is called a **Higher-Order Function**.

Most functions that accept callbacks are higher-order functions.

```js
function calculate(a, b, operation) {
  return operation(a, b);
}

function add(x, y) {
  return x + y;
}

function multiply(x, y) {
  return x * y;
}

console.log(calculate(5, 3, add));       // 8
console.log(calculate(5, 3, multiply));  // 15
```
In the above example, calculate is the higher-order function. Additionally, array methods like forEach, map, filter, and reduce are also considered higher-order functions (Built-in HOF's) in JavaScript.

---

### 5. Common Real-World Examples

#### Example 1: setTimeout
```js
function greet(name) {
  console.log(`Hello, ${name}!`);
}

setTimeout(greet, 1000, "Alex"); // "Alex" is passed as argument to greet
```

#### Example 2: Event Listener
```js
const button = document.querySelector("button");

button.addEventListener("click", function() {
  console.log("Button was clicked!");
});
```

#### Example 3: Array Methods
```js
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 17 },
  { name: "Charlie", age: 30 }
];

const adults = users.filter(function(user) {
  return user.age >= 18;
});

console.log(adults);
```

---

### 5. Callback Hell (The Problem)

When you nest many callbacks inside each other, the code becomes hard to read and maintain.

```js
getUser(function(user) {
  getOrders(user.id, function(orders) {
    getOrderDetails(orders[0], function(details) {
      console.log(details);
      // more nesting...
    });
  });
});
```

This pyramid shape is called **Callback Hell** (or Pyramid of Doom).

---

### 6. How to Avoid Callback Hell
Modern JavaScript prefers:
- **Promises**
- **Async/Await**

These make asynchronous code much cleaner than nested callbacks.

---

### Quick Summary

| Point              | Explanation                              |
|--------------------|------------------------------------------|
| What is it?        | Function passed to another function      |
| When does it run?  | Later (usually after some task finishes) |
| Common use         | Async tasks, events, array methods       |
| Main problem       | Callback Hell (deep nesting)             |
| Better alternatives| Promises & Async/Await                   |

---

**Key Takeaway**  
Callbacks are the **oldest** way to handle asynchronous code in JavaScript.  
They are still useful, but for complex async logic we now prefer Promises or `async/await`.
