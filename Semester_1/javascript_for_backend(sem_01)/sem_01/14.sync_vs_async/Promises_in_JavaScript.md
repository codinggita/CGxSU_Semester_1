
### 1. What is a Promise?
Imagine you order food online.  
You get an order confirmation (a “promise”) that the food will arrive later.  
- While waiting → **Pending**  
- Food arrives → **Fulfilled** (success)  
- Something goes wrong → **Rejected** (failure)

In JavaScript, a **Promise** is an object that represents a value that will be available in the future (after some time-consuming work finishes).

**Why do we need Promises?**  
Older code used nested callbacks (callback hell), which becomes hard to read. Promises make asynchronous code cleaner and easier to manage.

**Three states of a Promise:**
- **Pending** – still working
- **Fulfilled** – finished successfully (has a result)
- **Rejected** – failed (has an error)

Once a Promise is fulfilled or rejected, its state never changes.

**Activity Time**  
Explain in your own words (1–2 sentences) why Promises are better than nested callbacks for handling asynchronous code.

---

### 2. Creating a Promise
You create a Promise using the `Promise` constructor:

```js
const myPromise = new Promise((resolve, reject) => {
  // Do some work here (usually async)
  
  // If successful:
  resolve("Success value");
  
  // If failed:
  reject("Error message");
});
```

**Simple Example:**
```js
const orderFood = new Promise((resolve, reject) => {
  setTimeout(() => {
    const foodReady = true;   // change to false to test rejection

    if (foodReady) {
      resolve("Your pizza is ready!");
    } else {
      reject("Sorry, kitchen is closed");
    }
  }, 2000); // waits 2 seconds
});
```

- `resolve` → tells the Promise it succeeded  
- `reject` → tells the Promise it failed  
- The function inside runs immediately

**Activity Time**  
Create a Promise that resolves with your name after 1 second. (Just write the Promise — you don’t need to use it yet.)

---

### 3. Using a Promise – `.then()`, `.catch()`, `.finally()`
After creating a Promise, you “consume” it:

```js
orderFood
  .then(result => {
    console.log(result);          // runs if fulfilled
  })
  .catch(error => {
    console.log(error);           // runs if rejected
  })
  .finally(() => {
    console.log("Order process finished");  // always runs
  });
```

**Quick meanings:**
- `.then()` → handle success
- `.catch()` → handle error
- `.finally()` → do something no matter what (cleanup, hide loader, etc.)

**Activity Time**  
Take the `orderFood` Promise above and add a `.then()` that prints `"Enjoy your meal!"` after the success message.

---

### 4. Promise Chaining
You can connect multiple `.then()` calls one after another.  
Each `.then()` can return a value that the next `.then()` receives.

```js
orderFood
  .then(message => {
    console.log(message);
    return "Please pay the bill";     // this value goes to next then
  })
  .then(nextMessage => {
    console.log(nextMessage);
  })
  .catch(error => {
    console.log("Error:", error);
  });
```

**Tip:** Always return a value (or another Promise) from `.then()` if you want the chain to continue with data.

**Activity Time**  
Start with a Promise that resolves with the number `10`. Chain two `.then()` calls that multiply the value by `2` each time, then print the final result.

---

### 5. Handling Errors
Errors can happen in two places:
1. Inside the Promise creator (executor)
2. Inside any `.then()`

```js
new Promise((resolve, reject) => {
  throw new Error("Something broke!");  // automatically becomes rejection
})
  .then(result => console.log(result))
  .catch(err => console.log("Caught:", err.message));
```

**Best practice for beginners:**  
Always put a `.catch()` at the end of your chain so errors don’t go unnoticed.

**Activity Time**  
Write a Promise that resolves successfully, then throw an error inside the first `.then()`. Catch the error and print `"Oops! Something went wrong."`

---

### 6. Useful Built-in Promise Methods
These help when you work with more than one Promise:

| Method                  | Simple Meaning                              | When to use                          |
|-------------------------|---------------------------------------------|--------------------------------------|
| `Promise.all()`         | Wait for **all** Promises to succeed        | Need every result                    |
| `Promise.race()`        | Take the **first** one that finishes        | Timeouts or fastest response         |
| `Promise.any()`         | Take the **first** one that succeeds        | Any success is enough                |
| `Promise.allSettled()`  | Wait for all to finish (success or fail)   | Want results of everything           |
| `Promise.resolve()`     | Create a Promise that is already successful | Convert a normal value into a Promise|
| `Promise.reject()`      | Create a Promise that is already failed     | Create an error Promise quickly      |

#### Examples for each method

**1. `Promise.all()`** – waits for all to succeed  
```js
const p1 = new Promise(resolve => setTimeout(() => resolve("A"), 1000));
const p2 = new Promise(resolve => setTimeout(() => resolve("B"), 2000));
const p3 = new Promise(resolve => setTimeout(() => resolve("C"), 1500));

Promise.all([p1, p2, p3])
  .then(results => console.log(results))   // ["A", "B", "C"] after ~2 seconds
  .catch(err => console.log("One failed:", err));
```

**2. `Promise.race()`** – takes the first one that finishes (success or fail)  
```js
const fast = new Promise(resolve => setTimeout(() => resolve("Fast one"), 500));
const slow = new Promise(resolve => setTimeout(() => resolve("Slow one"), 2000));

Promise.race([fast, slow])
  .then(result => console.log(result));    // "Fast one"
```

**3. `Promise.any()`** – takes the first one that **succeeds** (ignores rejections until all fail)  
```js
const fail1 = Promise.reject("Error 1");
const success = new Promise(resolve => setTimeout(() => resolve("I won!"), 800));
const fail2 = Promise.reject("Error 2");

Promise.any([fail1, success, fail2])
  .then(result => console.log(result))     // "I won!"
  .catch(err => console.log("All failed"));
```

**4. `Promise.allSettled()`** – waits for all, whether they succeed or fail  
```js
const p1 = Promise.resolve("Success");
const p2 = Promise.reject("Failed");
const p3 = Promise.resolve("Also success");

Promise.allSettled([p1, p2, p3])
  .then(results => console.log(results));
/* Output:
[
  { status: "fulfilled", value: "Success" },
  { status: "rejected", reason: "Failed" },
  { status: "fulfilled", value: "Also success" }
]
*/
```

**5. `Promise.resolve()`** – instantly creates a successful Promise  
```js
Promise.resolve("Hello")
  .then(value => console.log(value));      // "Hello"
```

**6. `Promise.reject()`** – instantly creates a failed Promise  
```js
Promise.reject("Something went wrong")
  .catch(error => console.log(error));     // "Something went wrong"
```

**Activity Time**  
Create three Promises that resolve after 1s, 2s, and 3s with the values `"X"`, `"Y"`, and `"Z"`. Use `Promise.all` and `Promise.race` on them and observe the difference in output.

---

### 7. Quick Comparison: Callbacks vs Promises

| Feature            | Callbacks                     | Promises                     |
|--------------------|-------------------------------|------------------------------|
| Readability        | Gets nested and messy         | Flat and clean               |
| Error handling     | Check error in every function | One `.catch()` at the end    |
| Chaining work      | Hard                          | Easy with `.then()`          |

**Activity Time**  
Rewrite this nested callback in your mind (or on paper) using Promises:  
`getUser(id, (user) => { getPosts(user.id, (posts) => { console.log(posts); }); });`

---

### 8. Practice Questions

#### Section 1 – What is a Promise & Creating One
1. Create a Promise that waits 1.5 seconds and then resolves with the message `"Hello, Promise!"`.  
2. Create a Promise that has a 50% chance of resolving with `"Success"` and 50% chance of rejecting with `"Failed"`.

#### Section 2 – Using `.then()`, `.catch()`, `.finally()`
1. Take the Promise from question 1 and use `.then()` to print the message, then add a `.finally()` that prints `"Finished"`.  
2. Create a Promise that rejects with the message `"Network error"`. Catch the error and print only that message.

#### Section 3 – Promise Chaining
1. Create a Promise that resolves with the number `5`. Chain two more `.then()` calls that each add `10` to the previous value, then print the final result.  
2. In a chain of three `.then()` calls, throw an error in the second one. Make sure the third `.then()` does not run and the error is caught.

#### Section 4 – Error Handling
1. Write a Promise whose executor function throws an error using `throw`. Catch and print the error message.  
2. Create a successful Promise, then inside the first `.then()` throw an error on purpose. Catch it and print a friendly message.

#### Section 5 – Promise Methods (all, race, etc.)
1. Create three Promises that resolve after 1 second, 2 seconds, and 3 seconds with the values `"A"`, `"B"`, and `"C"`. Use `Promise.all` to print all results together.  
2. Using the same three Promises, use `Promise.race` and print which value comes first.

#### Section 6 – Real-life Style Practice
1. Write a function called `delay(ms)` that returns a Promise which resolves after the given milliseconds. Use it to wait 2 seconds and then print `"Waited 2 seconds"`.  
2. Create two Promises: one that resolves with `"User data"` and one that rejects with `"Server error"`. Use `Promise.allSettled` to print the status and value/reason of both.

---

**Mini Cheatsheet**
```js
// Create
const p = new Promise((resolve, reject) => { ... });

// Use
p.then(value => { ... })
 .catch(error => { ... })
 .finally(() => { ... });

// Multiple
Promise.all([p1, p2])
Promise.race([p1, p2])
Promise.any([p1, p2])
Promise.allSettled([p1, p2])
Promise.resolve(value)
Promise.reject(error)
```

Start with the practice questions one section at a time. Try writing the code yourself before looking up solutions — that’s the fastest way to get comfortable with Promises!
