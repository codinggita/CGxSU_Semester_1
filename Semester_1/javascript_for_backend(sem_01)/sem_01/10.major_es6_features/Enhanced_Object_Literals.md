# Enhanced Object Literals (ES6)  
---

Enhanced Object Literals make creating objects **shorter and cleaner**.


### 1. Property Shorthand

When the variable name and property name are the same, you can write it shorter.

**Old way:**
```js
const name = "Arjun";
const age = 19;

const student = {
  name: name,
  age: age
};
```

**New way (ES6):**
```js
const name = "Arjun";
const age = 19;

const student = {
  name,
  age
};
```

---

### 2. Method Shorthand

You don’t need to write `function` inside objects.

**Old way:**
```js
const student = {
  greet: function() {
    console.log("Hello!");
  }
};
```

**New way (ES6):**
```js
const student = {
  greet() {
    console.log("Hello!");
  }
};
```

---

### 3. Computed Property Names

You can create property names dynamically using `[]`.

```js
const key = "score";

const student = {
  name: "Mahir",
  [key]: 95
};

console.log(student.score); // 95
```

You can also use expressions:
```js
const num = 1;

const obj = {
  ["item" + num]: "Laptop"
};

console.log(obj.item1); // Laptop
```

---

### Quick Example (All Together)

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

---

### Summary

| Feature                  | What it does                     | Example              |
|--------------------------|----------------------------------|----------------------|
| Property Shorthand       | Avoids repeating variable names  | `{ name }`           |
| Method Shorthand         | Shorter way to write methods     | `greet() {}`         |
| Computed Property Names  | Creates dynamic property names   | `{ [key]: value }`   |

These three features make object code shorter and easier to read.
