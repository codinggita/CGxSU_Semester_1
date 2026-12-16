# Assignment - Spread(...) & Rest(...) operator in JS(ES6)
---
### Spread with Arrays

1. Create a new array that is an exact copy of `[10, 20, 30]` using the spread operator. Then add the number `40` at the end of the new array without changing the original.

2. You have two arrays:  
   `let frontend = ["HTML", "CSS"]`  
   `let backend = ["Node", "MongoDB"]`  
   Merge them into a single array called `fullStack` using spread.

3. Given the array `let scores = [45, 67, 89, 32, 90]`, create a new array that contains `0` at the beginning, all the scores in the middle, and `100` at the end. Also convert the string `"JavaScript"` into an array of individual characters using spread.

---

### Spread with Objects

1. Make a shallow copy of this object using spread:  
   `let student = { name: "Arjun", age: 19 }`

2. Merge these two objects into one:  
   `let personal = { name: "Krishna", city: "Ahmedabad" }`  
   `let academic = { branch: "CSE", year: 2 }`

3. Start with this object:  
   `let user = { name: "Jenil", age: 20, city: "Surat" }`  
   Create a new object that keeps all existing properties, changes the age to `21`, and adds a new property `college: "CodingGita"`. Make sure the original object remains unchanged.

---

### Spread in Function Calls

1. Write a function `multiply(a, b, c)` that returns the product of three numbers. Then call it by spreading the array `[2, 4, 5]`.

2. Use the spread operator with `Math.max()` to find the highest number from the array `[78, 92, 65, 88, 95]`.

3. Create a function `introduce(name, age, city)` that prints a sentence using the three parameters. Call this function by spreading an array that contains a name, age, and city. Also demonstrate what happens if the array has more or fewer than 3 elements.

---

### Rest in Function Parameters

1. Write a function `sumAll(...numbers)` that accepts any number of arguments and returns their total sum.

2. Create a function `showDetails(firstName, ...otherInfo)` that prints the first name separately and the remaining values as an array.

3. Write a function `calculateAverage(...marks)` that takes any number of marks, calculates their average, and returns it. If no marks are passed, return `0`. Also handle the case where only one mark is given.

---

### Rest in Array Destructuring

1. From the array `["HTML", "CSS", "JavaScript", "React"]`, extract the first element into a variable called `first` and put the remaining elements into an array called `rest`.

2. Given `let colors = ["Red", "Green", "Blue", "Yellow", "Purple"]`, extract the first two colors into separate variables and collect the rest into a new array.

3. You have an array of student names: `["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"]`. Extract the first name as `monitor`, the second name as `viceMonitor`, and put all remaining names into an array called `students`. Then write a small function that accepts any number of extra names using rest and adds them to the `students` array.

---

### Rest in Object Destructuring

1. From this object:  
   `let student = { name: "Arjun", age: 19, branch: "CSE" }`  
   Extract the `name` into a variable and put the remaining properties into a new object called `details`.

2. Given:  
   `let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }`  
   Extract `title` and `price` into separate variables and collect the rest of the properties into an object called `info`.

3. Start with this object:  
   `let user = { name: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }`  
   Extract `name` and `skills`. Put everything else into a new object called `profile`. Then create a function that accepts any number of additional skills using rest and returns a new skills array that combines the original skills with the new ones.
