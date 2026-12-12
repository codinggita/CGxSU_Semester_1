# Spread & Rest Operators (`...`) in JavaScript
---

### 1. What is `...`?
The same symbol `...` does **two different jobs**:

- **Spread** → Expands / unpacks values  
- **Rest** → Collects / groups values  

**Rule of thumb:**
- Used while **calling** a function or making arrays/objects → **Spread**
- Used in **function parameters** or **destructuring** → **Rest**

---

### 2. Spread Operator (Expand / Unpack)

Spread takes something grouped (array, object, string) and **spreads it out**.

#### With Arrays

**Copy an array**
```javascript
let a = [1, 2, 3];
let b = [...a];          // new independent copy
```

**Merge arrays**
```javascript
let html = ["HTML", "Tags"];
let css = ["CSS", "Selectors"];
let topics = [...html, ...css];  // ["HTML", "Tags", "CSS", "Selectors"]
```

**Add elements**
```javascript
let arr = [1, 2, 3];
let result = [0, ...arr, 4];     // [0, 1, 2, 3, 4]
```

**String → Array**
```javascript
let name = "Krishna";
let letters = [...name];         // ["K", "r", "i", "s", "h", "n", "a"]
```

#### With Objects

**Copy object**
```javascript
let student = { name: "Arjun", age: 18 };
let newStudent = { ...student };
```

**Merge objects**
```javascript
let info = { name: "Mahir" };
let marks = { html: 90, css: 88 };
let student = { ...info, ...marks };
```

**Add or overwrite properties**
```javascript
let student = { name: "Jenil", age: 19 };
let updated = { ...student, age: 20, branch: "CSE" };
// age becomes 20, branch is added
```

#### In Function Calls
```javascript
function sum(a, b, c) {
  return a + b + c;
}

let nums = [10, 20, 30];
console.log(sum(...nums));     // 60

console.log(Math.max(...[85, 92, 78]));  // 92
```

---

### 3. Rest Operator (Collect / Group)

Rest gathers multiple values into **one array** (or object).

#### In Function Parameters
```javascript
function total(...nums) {
  let sum = 0;
  for (let n of nums) sum += n;
  return sum;
}

console.log(total(10, 20, 30, 40));  // 100
```

**First value separate, rest grouped**
```javascript
function show(first, ...others) {
  console.log(first);    // 10
  console.log(others);   // [20, 30, 40]
}

show(10, 20, 30, 40);
```

#### In Array Destructuring
```javascript
let arr = [10, 20, 30, 40];
let [a, ...rest] = arr;

console.log(a);     // 10
console.log(rest);  // [20, 30, 40]
```

#### In Object Destructuring
```javascript
let student = {
  name: "Krishna",
  age: 18,
  branch: "CSE",
  city: "Ahmedabad"
};

let { name, ...details } = student;

console.log(name);     // Krishna
console.log(details);  // { age: 18, branch: "CSE", city: "Ahmedabad" }
```

---

### 4. Quick Comparison

| Feature     | Spread                  | Rest                        |
|-------------|-------------------------|-----------------------------|
| Job         | Expand / unpack         | Collect / group             |
| Used in     | Arrays, objects, function calls | Function params, destructuring |
| Example     | `[...arr]`              | `function(...nums)` or `[a, ...rest]` |

---

### 5. Common Mistakes (Avoid These)

- Rest must be the **last** item:  
  `let [a, ...rest] = arr;` ✅  
  `let [...rest, a] = arr;` ❌

- You can only spread **iterables** (arrays, strings, objects).  
  Spreading a number like `...10` will give an error.

- When merging objects, **later properties overwrite earlier ones**.

---

### 6. Mini Practice

1. Copy this array with spread:  
   `let arr = [1, 2, 3];`

2. Merge these two objects:  
   `let a = { x: 1 };`  
   `let b = { y: 2 };`

3. Write a function that takes any number of marks and returns their average (use Rest).

4. From this array, get the first two names and put the rest in another array:  
   `let s = ["Jenil", "Mahir", "Krishna", "Arjun"];`

5. Find the maximum using spread:  
   `let marks = [88, 92, 75];`

---

**Remember:**  
- **Spread** = break apart  
- **Rest** = gather together  

That’s all you need to start using `...` confidently!
