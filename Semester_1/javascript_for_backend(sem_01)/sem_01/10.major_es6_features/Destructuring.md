# Destructuring in JS (ES6)
---
### What is it?
A clean way to **extract values** from arrays or objects and put them into variables.

---

### 1. Array Destructuring

```js
let arr = ["Mahir", 19, "CSE"];

let [name, age, branch] = arr;

console.log(name);   // Mahir
console.log(age);    // 19
console.log(branch); // CSE
```

---

### 2. Skip values

```js
let marks = [90, 85, 78, 92];

let [first, , third] = marks;

console.log(first); // 90
console.log(third); // 78
```

---

### 3. Default values

```js
let arr = ["Krishna"];

let [name, age = 18] = arr;

console.log(age); // 18 (default)
```

---

### 4. Swap variables (super useful)

```js
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a, b); // 20 10
```

---

### 5. Rest operator (`...`)

```js
let students = ["Jenil", "Arjun", "Krishna", "Yashvi"];

let [first, second, ...others] = students;

console.log(others); // ["Krishna", "Yashvi"]
```

---

### 6. Object Destructuring

```js
let student = {
  name: "Arjun",
  age: 19,
  branch: "CSE"
};

let { name, age, branch } = student;

console.log(name, age, branch);
```

**Order doesn’t matter** — it matches by property name.

---

### 7. Rename variables

```js
let { name: studentName, age: studentAge } = student;

console.log(studentName); // Arjun
```

---

### 8. Default values in objects

```js
let student = { name: "Yashvi" };

let { name, branch = "CSE" } = student;

console.log(branch); // CSE
```

---

### 9. Nested Object Destructuring

```js
let student = {
  name: "Jenil",
  marks: {
    math: 90,
    physics: 88
  }
};

let { name, marks: { math, physics } } = student;

console.log(math, physics); // 90 88
```

---

### 10. Destructuring in Function Parameters

```js
function show({ name, age }) {
  console.log(name, age);
}

show({ name: "Krishna", age: 18 });
```

---

### Quick Summary

| Feature          | Arrays     | Objects     |
|------------------|------------|-------------|
| Order matters    | Yes        | No          |
| Skip values      | Yes        | No          |
| Rename           | No         | Yes         |
| Rest (`...`)     | Yes        | Yes         |
| Default values   | Yes        | Yes         |

---

**Remember**:  
- Arrays → use `[]`  
- Objects → use `{}`
