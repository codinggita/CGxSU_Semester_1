# Assignment: Introduction to Asynchronous Programming in JavaScript
---
**Topic:** Synchronous vs Asynchronous Execution, Blocking Behaviour, Timers, and Basic Asynchronous Features


### **Section A: Conceptual Questions (Write answers in your own words)**

**Q1.** What is the difference between synchronous and asynchronous execution in JavaScript? Give one example of each.

**Q2.** What is blocking behaviour? Why is it considered a problem in web applications?

**Q3.** Why do we need asynchronous programming in JavaScript? Explain with a real-life website example.

---

### **Section B: Predict the Output**

**Q4.** Predict the output of the following code **before running it**. Then execute it and verify.

```js
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");

setTimeout(() => {
  console.log("D");
}, 1000);

console.log("E");
```

**Q5.** Predict the output of this code:

```js
console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
}, 2000);

setTimeout(() => {
  console.log("Timeout 2");
}, 1000);

console.log("End");
```

---

### **Section C: Coding Tasks**

**Q6. Synchronous Execution**  
Write a program that prints the following messages in order using normal function calls (no timers):

```
Program Started
Step 1 completed
Step 2 completed
Program Ended
```

**Q7. Blocking Behaviour**  
Write a program that:
- Prints `"Process Started"`
- Blocks the code for **4 seconds** using a `while` loop
- Then prints `"Process Ended"`

Observe and note what happens to the browser/tab during the 4 seconds.

**Q8. Asynchronous Execution with setTimeout**  
Write a program that does the following:
1. Prints `"Order Placed"`
2. After 2 seconds → prints `"Food is being prepared"`
3. After another 3 seconds (total 5 seconds from start) → prints `"Food is ready"`
4. Immediately after placing the order, prints `"You can continue browsing"`

**Q9. setInterval Practice**  
Create a simple counter using `setInterval` that:
- Starts from 1
- Prints the number every 1 second
- Automatically stops when it reaches 8 using `clearInterval`

**Q10. Combined Practice**  
Write a program that uses:
- One normal (synchronous) function
- One `setTimeout`
- One `setInterval`

Print suitable messages from each and stop the interval after **3** executions.

---

### **Section D: Mini Project**

**Q11. Student Result Simulator**

Create a program that simulates checking a student’s result:

1. Print `"Checking result..."`
2. After 3 seconds, print `"Result fetched successfully"`
3. After 1 more second, print `"Marks: 85/100"`
4. Immediately after starting, print `"Please wait while we fetch your result"`

Use only `setTimeout` for the delays.

---


