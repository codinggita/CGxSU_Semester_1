
### Practice Questions – JavaScript & Asynchronous Programming

**Q1.**  
Use `setTimeout()` to print `"Exam Starts Now"` after **2 seconds**.  
Expected output: `Exam Starts Now`

**Q2.**  
Given:  
```js
const productPrices = [450, 780, 320, 900, 550, 670];
```  
Use `slice()` to extract elements from index **1 to 4** (not including 4) and then find their **sum**.  
Expected output: `[780, 320, 900]` and sum = `2000`

**Q3.**  
Write a function that uses the **rest operator** to accept any number of scores and returns only the scores greater than **80**.  
Call it with `75, 88, 92, 60, 85`.  
Expected output: `[88, 92, 85]`

**Q4.**  
Given:  
```js
const productPrices = [450, 780, 320, 900, 550, 670];
```  
Use `forEach()` on `productPrices` to calculate both the **total** and the **minimum** price.  
Expected output: `Total = 3670, Minimum = 320`

**Q5.**  
Create a class `Car` with a constructor accepting `model` and `year`. Add a method `details()` that returns `"Model: <model>, Year: <year>"`. Create an object and call the method.  
Expected output: `Model: City, Year: 2022`

**Q6.**  
Given:  
```js
const productPrices = [450, 780, 320, 900, 550, 670];
```  
Use `filter()` to get all prices **strictly less than 600**, then reverse the resulting array.  
Expected output: `[550, 320, 450]`

**Q7.**  
Given:  
```js
const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
```  
Create a copy, sort it in **reverse alphabetical** order, then push `"Gandhinagar"`. Print using **`-`** separator.  
Expected output: `Vadodara-Surat-Rajkot-Jamnagar-Gandhinagar-Bhavnagar`

**Q8.**  
Write an `if-else` statement that checks `num = 0`. Print `"Zero"` if the number is 0, otherwise print `"Non-zero"`.  
Expected output: `Zero`

**Q9.**  
Use `setInterval()` to print `"Processing..."` every **1 second**. Stop after **4 times** using `clearInterval()`.  
Expected output:  
```
Processing...
Processing...
Processing...
Processing...
```

**Q10.**  
Given:  
```js
const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
```  
Create a copy of `cities`. Use `splice()` to remove the **first two** cities and insert `"Ahmedabad"` and `"Mehsana"` at the beginning. Print using **`,`** separator.  
Expected output: `Ahmedabad,Mehsana,Vadodara,Bhavnagar,Jamnagar`

**Q11.**  
Given:  
```js
const title = "Clean Code";
const author = "Robert";
```  
Using **enhanced object literals**, create an object that has property shorthand for `title` and `author`, and a method `info()` that returns `"<title> by <author>"`.  
Expected output: `Clean Code by Robert`

**Q12.**  
Given:  
```js
const productPrices = [450, 780, 320, 900, 550, 670];
```  
Use `splice()` to remove the **last three** elements from a copy of `productPrices`, then use `concat()` to add `[1100, 1300]`.  
Expected output: `[450, 780, 320, 1100, 1300]`

**Q13.**  
Write a `for` loop that prints numbers from **10 to 1** in reverse, but skips multiples of **3**.  
Expected output:  
```
10
8
7
5
4
2
1
```

**Q14.**  
Given:  
```js
const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
```  
Use `filter()` to get cities whose name length is **greater than 7**, then print them using **` | `** separator.  
Expected output: `Vadodara | Bhavnagar | Jamnagar`

**Q15.**  
Given:  
```js
const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };
```  
Write an arrow function that returns the price after a **20% discount**.  
Expected output: `44000`

**Q16.**  
Create a parent class `Person` with `name`. Create a child class `Employee` that extends it and adds `salary`. Create an object of `Employee` and print both properties.  
Expected output: `Name: Neha, Salary: 42000`

**Q17.**  
Given:  
```js
const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
```  
Use `map()` to convert every city name to **uppercase** and append the text `" City"`.  
Expected output: `["SURAT City", "RAJKOT City", "VADODARA City", "BHAVNAGAR City", "JAMNAGAR City"]`

**Q18.**  
Predict the output and give a one-line reason:  
```js
console.log(x);
var x = 10;
console.log(x);
```

**Q19.**  
Given:  
```js
const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };
```  
Use a template literal to print: `"Dell Inspiron is priced at 55000"`.  
Expected output: `Dell Inspiron is priced at 55000`

**Q20.**  
Write a `while` loop that prints the cubes of numbers from **1 to 4**.  
Expected output:  
```
1
8
27
64
```

**Q21.**  
Given:  
```js
const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };
```  
Use the spread operator to copy the `laptop` object and add two new properties: `color: "black"` and `ram: "16GB"`.  
Expected output: `{ brand: "Dell", price: 55000, model: "Inspiron", color: "black", ram: "16GB" }`

**Q22.**  
Given:  
```js
const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };
```  
Use destructuring to extract `brand` and `model`, and give a default value `warranty = 1` for a missing property.  
Expected output: `Dell, Inspiron, 1`

**Q23.**  
Declare a variable with `const` containing an array. Push a new value into it and print the array. Then try to reassign the whole array and observe the error.  
Expected output: Array updates successfully, but reassignment throws `TypeError`

**Q24.**  
Given:  
```js
const product = {
  name: "Keyboard",
  "product brand": "Logitech",
  prices: { base: 1299, sale: 999, bulk: 850 }
};
```  
Print the product name with **dot notation** and the brand with **bracket notation**.  
Expected output: `Keyboard, Logitech`

**Q25.**  
Write a function that uses rest parameters to accept a first number and then any number of additional values. Return the **product** of the additional values only.  
Call with `(2, 4, 5, 3)`.  
Expected output: `60`

**Q26.**  
Given:  
```js
const prices = { base: 1299, sale: 999, bulk: 850 };
```  
Use a `for...in` loop on the nested `prices` object to calculate the **average** of all three prices.  
Expected output: `1049.333...` (or approximately `1049.33`)

**Q27.**  
Given:  
```js
const numbers = [12, 25, 8, 40, 15, 30];
```  
Use `reduce()` to find the **sum of squares** of all numbers.  
Expected output: `3278`

**Q28.**  
Using enhanced object literals, create an object with a **computed property** name stored in `prop = "status"` and a method `check()` that returns `"Active"`.  
Expected output: `{ status: "Active", check: [Function] }`

**Q29.**  
Given:  
```js
const numbers = [12, 25, 8, 40, 15, 30];
```  
use shift(), pop(), unshift(5), and push(50) on a copy.  
Expected output: `[5, 25, 8, 40, 15, 50]`

**Q30.**  
Write an `if-else if-else` ladder for temperature `temp = 32`:  
- `"Hot"` if ≥ 35  
- `"Warm"` if ≥ 25  
- `"Cool"` otherwise  
Expected output: `Warm`

**Q31.**  
Given:  
```js
const prices = { base: 1299, sale: 999, bulk: 850 };
```  
Use `Object.keys()` on the nested `prices` object and print the keys joined by **` - `**.  
Expected output: `base - sale - bulk`

**Q32.**  
Given:  
```js
const numbers = [12, 25, 8, 40, 15, 30];
```  
Use `includes()` to check whether **15** exists in the `numbers` array.  
Expected output: `true`

**Q33.**  
Create a parent class `Shape` with a method `area()`. Create a child class `Rectangle` that overrides `area()` to return `length * width`. Create an object and call the method.  
Expected output: `48` (for length=8, width=6)

**Q34.**  
Given:  
```js
const prices = { base: 1299, sale: 999, bulk: 850 };
```  
Use `Object.values()` on the nested `prices` object to find the **lowest** price.  
Expected output: `850`

**Q35.**  
Write a `do...while` loop that prints the numbers **5, 10, 15, 20**.  
Expected output:  
```
5
10
15
20
```

**Q36.**  
Given:  
```js
const numbers = [12, 25, 8, 40, 15, 30];
```  
Use `indexOf()` to find the position of **40** in the `numbers` array.  
Expected output: `3`

**Q37.**  
Given:  
```js
const prices = { base: 1299, sale: 999, bulk: 850 };
```  
Use `Object.entries()` on the nested `prices` object to print only the entries where the value is **less than 1000**.  
Expected output:  
```
sale : 999
bulk : 850
```

**Q38.**  
Evaluate and print the result of:  
```js
let x = 8, y = 3;
console.log(x ** y > 500 && x % y === 2);
```  
Expected output: `true`

**Q39.**  
Given:  
```js
const place = { name: "Junagadh", state: "Gujarat", famous: "Gir" };
```  
Use a template literal to print: `"Junagadh in Gujarat is famous for Gir"`.  
Expected output: `Junagadh in Gujarat is famous for Gir`

**Q40.**  
Given:  
```js
const numbers = [12, 25, 8, 40, 15, 30];
```  
Use the spread operator to create a new array containing all elements of `numbers` followed by `100` and `200`.  
Expected output: `[12, 25, 8, 40, 15, 30, 100, 200]`

**Q41.**  
Write a function that uses rest parameters to collect all arguments after the first one and return them as a **reversed array**.  
Call with `("start", 10, 20, 30)`.  
Expected output: `[30, 20, 10]`

**Q42.**  
Given:  
```js
const numbers = [12, 25, 8, 40, 15, 30];
```  
Use destructuring with rest to separate the **last** element from the rest of the `numbers` array.  
Expected output: `Last = 30 | Others = [12, 25, 8, 40, 15]`

**Q43.**  
Predict the output and give a one-line reason:  
```js
function demo() {
  console.log(typeof value);
  let value = 100;
}
demo();
```

**Q44.**  
Create a class `Counter` with a count (initialized to 0). Add methods `increment()` and `getCount()`. Call `increment()` three times and print the count.  
Expected output: `3`

**Q45.**  
Given:  
```js
const staff = { id: 205, name: "Pooja", dept: "HR" };
```  
Use `Object.keys()` to count the number of properties.  
Expected output: `3`

**Q46.**  
Write nested `for` loops to print this pattern:  
```
*
* *
* * *
```  
Expected output: the pattern shown above

**Q47.**  
Given:  
```js
const staff = { id: 205, name: "Pooja", dept: "HR" };
```  
Use `Object.entries()` on the `staff` object to print only the properties whose values are **strings**.  
Expected output:  
```
name : Pooja
dept : HR
```

**Q48.**  
Using logical operators, check whether `n = 45` is divisible by **both 5 and 9**. Print `"Divisible"` or `"Not Divisible"`.  
Expected output: `Divisible`

**Q49.**  
Using enhanced object literals with method shorthand, create an object that has a method `double(n)` returning `n * 2`. Call it with `15`.  
Expected output: `30`

**Q50.**  
Write a `switch` statement for `month = 11` that prints the corresponding month name.  
Expected output: `November`

---

