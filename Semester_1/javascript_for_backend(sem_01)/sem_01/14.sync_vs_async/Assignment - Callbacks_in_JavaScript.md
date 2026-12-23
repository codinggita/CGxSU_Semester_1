# Assignment: Callbacks in JavaScript

**Topic:** Understanding Callbacks, Higher-Order Functions, Synchronous & Asynchronous Callbacks, and Callback Hell

---

### **Section A: Conceptual Questions (Write answers in your own words)**

**Q1.** What is a callback function? Explain with a simple real-life example.

**Q2.** What is the difference between a synchronous callback and an asynchronous callback? Give one example of each.

**Q3.** What is a Higher-Order Function? Why are most functions that accept callbacks called Higher-Order Functions?

**Q4.** What is Callback Hell (Pyramid of Doom)? Why is it considered a problem, and what are the modern alternatives?

---

### **Section B: Predict the Output**

**Q5.** Predict the output of the following code **before running it**:

```js
function processUser(name, callback) {
  console.log("Processing user: " + name);
  callback();
}

function onComplete() {
  console.log("Process completed!");
}

console.log("Start");
processUser("Alex", onComplete);
console.log("End");
```

**Q6.** Predict the output of this code:

```js
console.log("A");

setTimeout(function() {
  console.log("B");
}, 0);

console.log("C");

setTimeout(function() {
  console.log("D");
}, 1000);

console.log("E");
```

---

### **Section C: Coding Tasks**

**Q7. Basic Callback**  
Create a function called `greetUser` that accepts two parameters: `name` and a callback function.  
- Inside the function, print `"Hello, <name>"`  
- Then call the callback function.  
- Pass a callback that prints `"Welcome to the course!"`.

**Q8. Synchronous Callback (Array Method)**  
Create an array of numbers: `[5, 10, 15, 20, 25]`.  
Use the `forEach` method with a callback to print each number multiplied by 2.

**Q9. Asynchronous Callback (setTimeout)**  
Write a program that:
1. Prints `"Task started"`
2. Uses `setTimeout` to print `"Task completed"` after 3 seconds
3. Immediately prints `"You can continue working"`

**Q10. Higher-Order Function**  
Create a higher-order function called `calculate` that accepts three parameters: `a`, `b`, and a callback.  
- Create two callback functions: `add` and `multiply`  
- Call `calculate` twice — once with `add` and once with `multiply`  
- Print the results.

**Q11. Filter with Callback**  
Create an array of objects:

```js
const students = [
  { name: "Riya", marks: 85 },
  { name: "Aman", marks: 42 },
  { name: "Sneha", marks: 67 },
  { name: "Rohan", marks: 39 }
];
```

Use the `filter` method with a callback to get only the students who scored **50 or above**. Print the result.

---

### **Section D: Challenge Questions**

**Q12. Nested Callbacks (Understanding Callback Hell)**  
Write a program using nested `setTimeout` that prints the following messages with delays:

1. `"Step 1: Order placed"` → immediately  
2. `"Step 2: Food is being prepared"` → after 2 seconds  
3. `"Step 3: Food is ready"` → after another 2 seconds  
4. `"Step 4: Out for delivery"` → after another 2 seconds  

**Note:** Use nested callbacks (do not use Promises or async/await).

**Q13. Custom Higher-Order Function**  
Create a function called `repeatAction` that takes two parameters:
- A number `n`
- A callback function

The function should call the callback `n` times.  
Example: If you pass `3` and a callback that prints `"Hello"`, it should print `"Hello"` three times.

---

### **Section E: Mini Project (Optional but Recommended)**

**Q14. Simple Event Simulation**

Create a program that simulates a button click using a callback:

1. Create a function `onButtonClick` that accepts a callback.
2. Inside it, print `"Button clicked!"` and then call the callback.
3. Pass a callback that prints `"Opening the page..."`.
4. Also create another version using `setTimeout` so that the message `"Page loaded successfully"` appears after 2 seconds.

---

