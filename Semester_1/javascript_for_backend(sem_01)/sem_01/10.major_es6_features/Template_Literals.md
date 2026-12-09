# Template Literals (Backticks `` ` ``) 
---

### What are they?
Strings written with **backticks** `` ` `` instead of `" "` or `' '`.

```js
let msg = `Hello World`;
```

### Why useful?
- Easy to insert variables
- Easy multiline text
- Cleaner than using `+`

---

### 1. Insert variables (Interpolation)
Use `${variable}`

```js
let name = "Arjun";
let course = "JavaScript";

let msg = `Hello ${name}, welcome to ${course}`;
console.log(msg);
// Hello Arjun, welcome to JavaScript
```

---

### 2. Insert expressions
You can put any calculation inside `${ }`

```js
let a = 10, b = 20;
console.log(`Sum: ${a + b}`);        // Sum: 30
console.log(`Product: ${a * b}`);    // Product: 200
```

---

### 3. Multiline strings (no `\n` needed)

```js
let msg = `
Hello
Welcome
to CodingGita
`;
console.log(msg);
```

---

### 4. HTML templates (very common)

```js
let name = "Yashvi";
let age = 18;

let card = `
<div>
  <h2>${name}</h2>
  <p>Age: ${age}</p>
</div>
`;
```

---

### 5. Ternary operator inside

```js
let marks = 92;
console.log(`Status: ${marks >= 90 ? "Topper" : "Regular"}`);
```

---

### 6. Objects & Arrays

```js
let student = { name: "Krishna", branch: "CSE" };
console.log(`Student: ${student.name} - ${student.branch}`);

let topics = ["HTML", "CSS", "JS"];
console.log(`We teach: ${topics.join(", ")}`);
```

---

### Common Mistakes

| Wrong | Why |
|-------|-----|
| `"Hello ${name}"` | Quotes don’t work with `${}` |
| `` `Hello name` `` | Forgot `${}` |
| `"Value is ${x}"` | Must use backticks |

---

### Quick Summary

| Feature              | Template Literals | Old Strings |
|----------------------|-------------------|-------------|
| Insert variables     | Yes `${}`         | No (need +) |
| Multiline            | Easy              | Hard        |
| Expressions          | Yes               | No          |
| Clean & readable     | Yes               | No          |

---

**Remember**: Always use **backticks** `` ` `` when you want `${ }` or multiple lines.
