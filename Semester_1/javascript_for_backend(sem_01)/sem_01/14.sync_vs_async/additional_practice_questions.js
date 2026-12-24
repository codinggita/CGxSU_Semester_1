
---

### Practice Set – JavaScript & Asynchronous Programming 

**Q1.**  
Given:  
```js
const colors = ["Red", "Blue", "Green", "Yellow", "Purple"];
```  
Use `sort()` on a **copy** of the array to arrange the colors alphabetically.  
Expected output: `["Blue", "Green", "Purple", "Red", "Yellow"]`

**Q2.**  
Use `setTimeout()` to print `"Welcome to JS"` after **3 seconds**.  
Expected output: `Welcome to JS`

**Q3.**  
Given:  
```js
const book = { title: "JS Guide", pages: 250, author: "Alex" };
```  
Write an **arrow function** that returns the number of pages after a **20% discount** (i.e., 80% of original pages).  
Expected output: `200`

**Q4.**  
Given:  
```js
const numbers = [12, 45, 8, 67, 23, 90];
```  
Use `slice()` to extract the elements from index **1 to 4** (not including 4).  
Expected output: `[45, 8, 67]`

**Q5.**  
Use a `for...in` loop to calculate the **total salary** of all employees.  
Given:  
```js
const employees = { Ravi: 35000, Sneha: 42000, Karan: 28000 };
```  
Expected output: `105000`

**Q6.**  
Use `filter()` on the `numbers` array to get all numbers that are **greater than 30**.  
Expected output: `[45, 67, 90]`

**Q7.**  
Use the **spread operator** to create a copy of the `book` object and add a new property `language: "English"`.  
Expected output: `{ title: "JS Guide", pages: 250, author: "Alex", language: "English" }`

**Q8.**  
Use `setInterval()` to print `"Tick"` every **2 seconds**. Stop after printing it **4 times** using `clearInterval()`.  
Expected output:  
```
Tick
Tick
Tick
Tick
```

**Q9.**  
Use `Object.keys()` to print all employee names.  
Expected output: `["Ravi", "Sneha", "Karan"]`

**Q10.**  
Using a **template literal**, print a sentence that shows the title and author of the book.  
Expected output: `JS Guide is written by Alex`

**Q11.**  
Use `map()` to convert every color name in the `colors` array to **lowercase**.  
Expected output: `["red", "blue", "green", "yellow", "purple"]`

**Q12.**  
Print Ravi’s salary using **dot notation** and Sneha’s salary using **bracket notation**.  
Expected output: `35000, 42000`

**Q13.**  
Use `forEach()` on the `numbers` array to calculate the **product** of all numbers.  
Expected output: `40240800` (or the correct calculated product)

**Q14.**  
Use **destructuring** to extract `title`, `pages` and a default property `edition` with value `1`.  
Expected output: `JS Guide, 250, 1`

**Q15.**  
Use `Object.values()` to find the **lowest** salary.  
Expected output: `28000`

**Q16.**  
Use `concat()` to add `[5, 15]` to the end of the `numbers` array, then use `reverse()` on the new array.  
Expected output: `[15, 5, 90, 23, 67, 8, 45, 12]`

**Q17.**  
Use `splice()` on a **copy** of the `colors` array to replace `"Green"` with `"Orange"`.  
Expected output: `["Red", "Blue", "Orange", "Yellow", "Purple"]`

**Q18.**  
Predict the output of the following code and give a one-line reason:  
```js
function test() {
  console.log(city);
  var city = "Mumbai";
  console.log(city);
}
test();
```

**Q19.**  
Use `Object.entries()` to print the names of employees whose salary is **above 30000**.  
Expected output:  
```
Ravi
Sneha
```

**Q20.**  
Use `filter()` to get only those color names that have **more than 4 letters**.  
Expected output: `["Green", "Yellow", "Purple"]`

---
