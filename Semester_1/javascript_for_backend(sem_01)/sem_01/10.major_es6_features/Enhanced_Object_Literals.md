# Enhanced Object Literals (ES6)

Enhanced Object Literals were introduced in ES6 to make object creation **shorter, cleaner, and more expressive**. They reduce repetitive syntax and allow more dynamic object construction.

---

### 1. What Are Enhanced Object Literals?

Before ES6, object literals required verbose syntax for properties and methods. ES6 enhanced them with three main improvements:

- Property shorthand
- Method shorthand
- Computed property names

These features make objects more readable and flexible, especially when creating objects from variables or returning them from functions.

---

### 2. Property Shorthand

When the **variable name** and the **property name** are the same, you can omit the value.

**Before ES6:**
```js
const name = "Arjun";
const age = 19;

const student = {
  name: name,
  age: age
};
```

**ES6:**
```js
const name = "Arjun";
const age = 19;

const student = {
  name,
  age
};
```

**Key Point:** This only works when the variable name exactly matches the desired property name.

---

### 3. Method Shorthand

You can define methods inside objects without writing the `function` keyword.

**Before ES6:**
```js
const student = {
  greet: function() {
    console.log("Hello!");
  }
};
```

**ES6:**
```js
const student = {
  greet() {
    console.log("Hello!");
  }
};
```

You can also use generator methods:
```js
const obj = {
  *generate() {
    yield 1;
    yield 2;
  }
};
```

**Note:** Method shorthand creates regular methods (not arrow functions), so `this` behaves normally.

---

### 4. Computed Property Names

You can use an **expression** as a property name by wrapping it in square brackets `[]`.

**Basic Example:**
```js
const key = "score";

const student = {
  name: "Mahir",
  [key]: 95
};

console.log(student.score); // 95
```

**Using Expressions:**
```js
const index = 1;

const obj = {
  ["item" + index]: "Laptop",
  ["item" + (index + 1)]: "Keyboard"
};

// Result: { item1: "Laptop", item2: "Keyboard" }
```

**Using Function Return Value:**
```js
function getKey() {
  return "status";
}

const order = {
  id: 101,
  [getKey()]: "Delivered"
};

console.log(order.status); // "Delivered"
```

**Key Point:** The expression inside `[]` is evaluated at runtime, making this feature very powerful for dynamic keys.

---

### 5. Combining the Features

You can freely mix all three features in a single object.

```js
const name = "Arjun";
const age = 19;
const subject = "Maths";

const student = {
  name,                // Property shorthand
  age,
  [subject]: 90,       // Computed property
  greet() {            // Method shorthand
    console.log(`Hi, I am ${this.name}`);
  }
};

student.greet(); // Hi, I am Arjun
```

This pattern is widely used in modern JavaScript (especially in React and Node.js).

---

### 6. Practical Use Cases

**1. Returning Objects from Functions (Clean Pattern)**
```js
function getMarks() {
  const math = 90;
  const physics = 88;
  const chemistry = 92;

  return { math, physics, chemistry };
}
```

**2. Dynamic Form Fields**
```js
const fieldName = "email";

const formData = {
  [fieldName]: "student@gmail.com",
  submit() {
    console.log("Form submitted");
  }
};
```

**3. API Response Formatting**
```js
function sendResponse(status, data) {
  return {
    status,
    data,
    timestamp: Date.now()
  };
}
```

---

### 7. Common Mistakes

**Mistake 1: Forgetting brackets for computed properties**
```js
// Wrong
const key = "score";
const obj = { key: 95 };     // Creates property named "key"

// Correct
const obj = { [key]: 95 };   // Creates property named "score"
```

**Mistake 2: Confusing method shorthand with arrow functions**
```js
const obj = {
  // Method shorthand (correct `this`)
  regular() {
    console.log(this);
  },

  // Arrow function (lexical `this`)
  arrow: () => {
    console.log(this);
  }
};
```

**Mistake 3: Overwriting properties when combining objects**
When using the spread operator (`...`), the **last** property wins if keys conflict.

---

### 8. Summary Table

| Feature                  | Syntax Example                  | Purpose                              |
|--------------------------|----------------------------------|--------------------------------------|
| Property Shorthand       | `{ name, age }`                 | Avoid repeating variable names       |
| Method Shorthand         | `{ greet() {} }`                | Shorter method definition            |
| Computed Property Names  | `{ [key]: value }`              | Create dynamic property names        |

---

### 9. Exercises

**Exercise 1**  
Create an object with `name`, `age`, and `branch` using property shorthand.

**Exercise 2**  
Add a method `show()` using method shorthand that prints the student’s details.

**Exercise 3**  
Create a dynamic property using:
```js
const field = "marks";
```

**Exercise 4**  
Write a function that returns an object using property shorthand.

---

### 10. MCQs

**Q1.** What does this create?
```js
const name = "Krishna";
const obj = { name };
```
1. `{ name: undefined }`  
2. `{ Krishna: name }`  
3. `{ name: "Krishna" }`  
4. Error  

**Answer:** 3

---

**Q2.** Which is valid method shorthand?
1. `method: function() {}`  
2. `method() {}`  
3. `function method() {}`  
4. `method: () => {}`  

**Answer:** 2

---

**Q3.** What is the output?
```js
const key = "score";
const obj = { [key]: 88 };
console.log(obj.score);
```
1. `undefined`  
2. `88`  
3. `"score"`  
4. Error  

**Answer:** 2

---

### 11. Mini Assignment — Student Manager

Create a function `createStudent` that returns an object with:

**Properties:**
- `name`
- `age`
- `branch`
- `city` (default value: `"Ahmedabad"`)

**Methods:**
- `show()` → prints all details

**Computed Property:**
- Store marks under the key `"mark_<year>"`

**Example Call:**
```js
createStudent("Mahir", 19, "CSE", 2024, 92);
```

**Expected Output Structure:**
```js
{
  name: "Mahir",
  age: 19,
  branch: "CSE",
  city: "Ahmedabad",
  mark_2024: 92,
  show() { ... }
}
```

