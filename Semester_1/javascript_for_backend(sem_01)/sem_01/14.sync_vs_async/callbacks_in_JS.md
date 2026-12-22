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

### 4. Callback with Asynchronous Code

```js
console.log("1. Start");

setTimeout(function() {
  console.log("2. This runs after 2 seconds");
}, 2000);

console.log("3. End");
```

**Output:**
```
1. Start
3. End
2. This runs after 2 seconds
```

The function inside `setTimeout` is a **callback**. It runs later.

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
