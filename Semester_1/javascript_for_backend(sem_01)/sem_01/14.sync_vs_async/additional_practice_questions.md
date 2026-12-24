

### Practice Set – JavaScript & Asynchronous Programming

**Q1.**  
Use `setTimeout()` to print `"Exam Starts Now"` after **4 seconds**.  
Expected output: `Exam Starts Now`

**Q2.**  
Given:  
```js
const nums = [15, 28, 9, 42, 33, 7];
```  
Use `indexOf()` to find the position of the number **42**.  
Expected output: `3`

**Q3.**  
Use `reduce()` on the `nums` array to find the **sum** of all elements.  
Expected output: `134`

**Q4.**  
Use `find()` to get the **first number greater than 30** from the `nums` array.  
Expected output: `42`

**Q5.**  
Use `some()` to check whether **any** number in the `nums` array is less than **10**.  
Expected output: `true`

**Q6.**  
Use `join()` to convert the `nums` array into a single string separated by `" - "`.  
Expected output: `15 - 28 - 9 - 42 - 33 - 7`

**Q7.**  
Given:  
```js
const product = { name: "Laptop", price: 45000, brand: "Dell" };
```  
Write an **arrow function** that returns the price after adding **18% GST**.  
Expected output: `53100`

**Q8.**  
Using a **template literal**, print a sentence showing the product name and brand.  
Expected output: `Laptop is from Dell`

**Q9.**  
Use the **spread operator** to create a new array that contains all elements of `nums` plus the numbers `100` and `200` at the end.  
Expected output: `[15, 28, 9, 42, 33, 7, 100, 200]`

**Q10.**  
Use **destructuring** to extract `name` and `price` from the `product` object, and also give a default value `inStock = true`.  
Expected output: `Laptop, 45000, true`

**Q11.**  
Predict the output of the following code and give a one-line reason:  
```js
function demo() {
  console.log(item);
  let item = "Pen";
  console.log(item);
}
demo();
```

**Q12.**  
Given:  
```js
const scores = { Ankit: 78, Priya: 92, Rohan: 65, Neha: 88 };
```  
Print Ankit’s score using **dot notation** and Priya’s score using **bracket notation**.  
Expected output: `78, 92`

**Q13.**  
Use a `for...in` loop to count how many students scored **more than 80**.  
Expected output: `2`

**Q14.**  
Use `Object.keys()` to find the **number of students**.  
Expected output: `4`

**Q15.**  
Use `Object.values()` and `Math.max(... )` to find the **highest score**.  
Expected output: `92`

**Q16.**  
Use `Object.entries()` to print the names of students who scored **less than 70**.  
Expected output:  
```
Rohan
```

**Q17.**  
Given:  
```js
const cities = ["Pune", "Delhi", "Mumbai", "Chennai", "Kolkata"];
```  
Use `includes()` to check whether `"Mumbai"` is present in the array.  
Expected output: `true`

**Q18.**  
Use `findIndex()` to get the index of the city `"Chennai"`.  
Expected output: `3`

**Q19.**  
Use `every()` to check whether **all** city names have more than **3 letters**.  
Expected output: `true`

**Q20.**  
Use `push()` to add `"Hyderabad"` at the end of a **copy** of the `cities` array, then use `shift()` to remove the first city from that new array.  
Expected output: `["Delhi", "Mumbai", "Chennai", "Kolkata", "Hyderabad"]`

---
