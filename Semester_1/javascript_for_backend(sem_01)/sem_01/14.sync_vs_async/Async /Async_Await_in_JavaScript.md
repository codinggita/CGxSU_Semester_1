# Async / Await in JavaScript  

---

### 1. What is Async-Await?

async and await are modern syntax for working with Promises and asynchronous code (tasks that take time, such as fetching data from a server, reading a file, or waiting for a timer).

Before async-await, people used **callbacks** or **Promises**, which could get messy (“callback hell”).  
Async-await makes asynchronous code look and feel almost like normal, step-by-step code.

**Activity Time**
1. In your own words, what problem does async-await solve compared to older ways of writing asynchronous code?
2. Give one real-life example of a task that is asynchronous (takes time) in a program.

---

### 2. Key Ideas

| Term             | Meaning |
|------------------|---------|
| **Synchronous**  | Code runs one line after another. The next line waits for the previous one to finish. |
| **Asynchronous** | Code can start a task and continue running other things while waiting for that task to finish. |
| **Promise**      | An object that represents a future value (or error). Async functions always return a Promise. |
| **async**        | Keyword that turns a function into an asynchronous function. |
| **await**        | Keyword that pauses the async function until a Promise **finishes/settled** (resolves or rejects). |

**Activity Time**
1. What is the difference between synchronous and asynchronous code?
2. What does an `async` function always return?

---

### 3. Basic Syntax

```js
// 1. Mark the function as async
async function fetchUserData() {
  // 2. Use await to wait for a Promise
  const response = await fetch("https://api.example.com/user");
  const data = await response.json();
  return data;
}
```

- An `async` function **always returns a Promise**.
- You can only use `await` **inside** an `async` function (or at the top level in modern modules).

**Activity Time**
1. Write a simple `async` function called `sayHi` that returns the string `"Hello!"`.
2. Can you use the `await` keyword outside an `async` function? Why or why not?

---

### 4. How It Works (Step by Step)

1. When the JavaScript engine sees `await`, it **pauses** the current async function.
2. It lets other code run while waiting.
3. When the Promise settles (finishes), the function continues from where it paused.
4. If the Promise succeeds → you get the value.
5. If the Promise fails → an error is thrown (you can catch it with `try/catch`).

**Activity Time**
1. What happens to the rest of the program while an `await` is waiting for a Promise?
2. What two possible outcomes can a Promise have after it settles?

---

### 5. Simple Examples

### Waiting for a timer
```js
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function sayHello() {
  console.log("Hello...");
  await wait(2000);           // waits 2 seconds
  console.log("...World!");
}

sayHello();
```

### Fetching data
```js
async function getPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();    //converts the response into usable JavaScript data
    console.log(posts);
  } catch (error) {
    console.error("Something went wrong:", error);
  }
}

getPosts();
```

### Multiple awaits (one after another)
```js
async function sequential() {
  const user = await fetchUser();
  const posts = await fetchPosts(user.id);
  const comments = await fetchComments(posts[0].id);
  return comments;
}
```

#### Running things in parallel (faster)
```js
async function parallel() {
  const [user, posts, comments] = await Promise.all([
    fetchUser(),
    fetchPosts(),
    fetchComments()
  ]);
  return { user, posts, comments };
}
```

**Activity Time**
1. What is the main difference between the sequential and parallel examples above?
2. Why might you prefer `Promise.all` when the tasks do not depend on each other?

---

### 6. Error Handling

Use normal `try...catch`:

```js
async function safeFetch() {
  try {
    const data = await fetch("https://bad-url.com");
    return await data.json();
  } catch (err) {
    console.error("Failed:", err.message);
    return null;
  }
}
```

You can also handle errors when calling the async function:

```js
safeFetch()
  .then(result => console.log(result))
  .catch(err => console.error(err));
```

**Activity Time**
1. Why is `try...catch` useful inside an async function?
2. Write a short async function that uses `try...catch` to handle a possible error when fetching data.

---

### 7. Important Rules & Tips

1. `await` only works inside `async` functions (except in modern environments that support top-level await).
2. Async functions always return a Promise — even if you `return 5;`.
3. Don’t forget `await` — otherwise you get the Promise object instead of the value.
4. Sequential (`await` one after another) vs Parallel (`Promise.all`) — choose based on whether tasks depend on each other.
5. Prefer async-await over deeply nested `.then()` chains for better readability.

**Activity Time**
1. What happens if you forget to write `await` before a Promise inside an async function?
2. Give one situation where you should use sequential awaits and one situation where you should use `Promise.all`.

---

### 8. Quick Comparison

| Style              | Readability | Error Handling      | Common Use     |
|--------------------|-------------|---------------------|----------------|
| Callbacks          | Hard        | Hard                | Old code       |
| Promises (`.then`) | Medium      | Medium              | Still used     |
| **Async-Await**    | **Easy**    | **Easy** (try/catch)| Preferred today|

**Activity Time**
1. Why do most developers prefer async-await over callbacks today?
2. Which style makes error handling the easiest, and why?

---

### 9. Common Beginner Mistakes

- Forgetting the `async` keyword.
- Using `await` outside an async function.
- Not handling errors with `try/catch`.
- Awaiting things that are not Promises (harmless but unnecessary).
- Thinking `async` makes the function run in a different thread (it doesn’t — JavaScript is still single-threaded).

**Activity Time**
1. Name two common mistakes beginners make with async-await.
2. Does using `async` create a new thread in JavaScript? Explain briefly.

---

### Section 10: Practice Questions


 **Note:** It is recommended to use `try...catch` for error handling in the solutions of the questions given below.  
 Solve the following questions using **async-await**.  
 (You may also practice the alternative `.then().catch()` method.)  
 Write clean and readable code.

---

**1. Score Checker Promise**  
Create a Promise that checks whether a student’s score is **50 or more**.  
- The Promise should stay in the **pending** state for **2 seconds** (use `setTimeout`).  
- If the score is 35 or more → resolve with a success message.  
- If the score is less than 35 → reject with a failure message.  

Then unwrap (handle) this Promise using **async-await** and display the result.

---

**2. Custom fetchData Function**  
Create a function named `fetchData` that returns a Promise.  
- The Promise should remain **pending for 3 seconds**.  
- After 3 seconds:  
  - Resolve the Promise with some sample data (e.g., an object or string or array of objects), **or**  
  - Reject the Promise with an error message.  

Handle this Promise using **async-await** (use `try...catch` to handle both success and error cases).

---

**3. Fetch All Users**  
Write an async function that fetches **all users** from the following API:  
- Base URL: `https://jsonplaceholder.typicode.com`  
- Endpoint: `/users`  

Log the list of users to the console.

---

**4. Fetch All Posts**  
Write an async function that fetches **all posts** from the following API:  
- Base URL: `https://jsonplaceholder.typicode.com`  
- Endpoint: `/posts`  

Log the list of posts to the console.

---

**5. Fetch a Single Post**  
Write an async function that fetches a **single post** using a post ID.  
- Base URL: `https://jsonplaceholder.typicode.com`  
- Endpoint: `/posts/{id}` (replace `{id}` with an actual number, e.g., `/posts/1`)  

Log the single post data to the console.

---

**6. Fetch All Comments**  
Write an async function that fetches **all comments** from the following API:  
- Base URL: `https://jsonplaceholder.typicode.com`  
- Endpoint: `/comments`  

Log the list of comments to the console.

---

**7. Fetch Comments of a Specific Post**  
Write an async function that fetches **all comments of a particular post**.  
- Base URL: `https://jsonplaceholder.typicode.com`  
- Endpoint: `/comments?postId={postId}` (example: `/comments?postId=1`)  

Log the filtered comments to the console.

---

**8. Sequential Fetching (Multiple Awaits)**  
Write an async function that performs the following steps **one after another** (sequentially):  

1. Fetch a single user → `https://jsonplaceholder.typicode.com/users/{userId}`  
2. Using the user’s `id`, fetch all posts of that user → `https://jsonplaceholder.typicode.com/posts?userId={user.id}`  
3. Using the first post’s `id`, fetch all comments of that post → `https://jsonplaceholder.typicode.com/comments?postId={posts[0].id}`  

Log the final comments to the console.

---

**9. Parallel Fetching with Promise.all (JSONPlaceholder)**  
Write an async function that fetches the following three resources **at the same time** using `Promise.all`:  

- All users → `/users`  
- All posts → `/posts`  
- All comments → `/comments`  

Base URL: `https://jsonplaceholder.typicode.com`  

Log all three results to the console.

---

**10. Parallel Fetching with Promise.all (Fake Store API)**  
Write an async function that fetches the following three resources **at the same time** using `Promise.all`:  

- All users → `/users`  
- All products → `/products`  
- All carts → `/carts`  

Base URL: `https://fakestoreapi.com`  

Log all three results to the console.

---

**11. Fetch Random Dog Image + Handle with .then().catch()**  
Write an async function that fetches a random dog image from:  
`https://dog.ceo/api/breeds/image/random`  

- Return the data from the async function.  
- Call the function and handle the returned Promise using `.then()` and `.catch()`.  
- **Bonus**: Display the dog image on a webpage.

---


---
