# Classes and Inheritance in JavaScript

JavaScript supports **Classes and Inheritance** using ES6 (introduced in ES2015).

Classes provide a way to create objects with similar properties and methods. Inheritance allows one class to reuse the properties and methods of another class.

Let's understand step by step.

## 1. What is a Class in JavaScript?

A **class is a blueprint for creating objects.**

For example, suppose we want to create multiple student objects with similar properties and methods.

Instead of creating objects individually, we can use a class.

### Syntax

```javascript
class ClassName {
    constructor() {
        // properties
    }

    method1() {
        // method logic
    }
}
```

### Example

```javascript
class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`My name is ${this.name}`);
        console.log(`My age is ${this.age}`);
    }
}

// Creating objects
const s1 = new Student("Rahul", 21);
const s2 = new Student("Priya", 22);

s1.introduce();
s2.introduce();
```

**Output:**
```text
My name is Rahul
My age is 21

My name is Priya
My age is 22
```

### Important Concepts

| Concept | Meaning |
|---|---|
| `class` | Defines a class |
| `constructor()` | Initializes object properties |
| `this` | Refers to the current object |
| `new` | Creates a new object (instance) |
| Method | Function defined inside a class |

---

## 2. What is Inheritance?

**Inheritance means acquiring properties and methods of one class into another class.**

It helps us reuse existing code instead of writing it again.

JavaScript uses the `extends` keyword to implement inheritance.

### Example

Consider two classes:
- Parent: `Person`
- Child: `Student`

A student is also a person, so the Student class can inherit from Person.

```javascript
// Parent class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
    }
}

// Child class
class Student extends Person {
    study() {
        console.log(`${this.name} is studying`);
    }
}

// Creating object
const s1 = new Student("Rahul", 21);

s1.introduce();
s1.study();
```

**Output:**
```text
Name: Rahul
Age: 21
Rahul is studying
```

Here:
- `Person` → Parent class
- `Student` → Child class
- `extends` → Establishes inheritance.
- `Student` can access the methods of `Person`.

---

## 3. What is super() in JavaScript?

The `super()` keyword is used to call the constructor of the parent class.

**Example:**

```javascript
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    constructor(name, age, course) {

        super(name, age);

        this.course = course;
    }

    display() {
        console.log(this.name);
        console.log(this.age);
        console.log(this.course);
    }
}

const s1 = new Student("Rahul", 21, "BTech CSE");

s1.display();
```

**Output:**
```text
Rahul
21
BTech CSE
```

### Why do we use super()?

- It calls the parent class constructor.
- It initializes the parent class properties.
- It allows the child class to add its own properties.

**Important:** When a child class has its own constructor, you must call `super()` before using `this`.

---

## 4. Method Overriding

When a child class defines a method with the same name as a parent class method, it is called **Method Overriding**.

The child class provides its own implementation.

```javascript
class Animal {
    sound() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Dog barks");
    }
}

const d1 = new Dog();

d1.sound();
```

**Output:**
```text
Dog barks
```

Here, the child class overrides the parent's `sound()` method.

We can also call the parent's method using `super`.

```javascript
class Dog extends Animal {
    sound() {
        super.sound();
        console.log("Dog barks");
    }
}
```

**Output:**
```text
Animal makes a sound
Dog barks
```

---

## 5. Types of Inheritance in JavaScript

JavaScript supports different inheritance patterns.

| Type | Meaning |
|---|---|
| Single | One child inherits from one parent |
| Multilevel | A child inherits from another child class |
| Hierarchical | Multiple child classes inherit from one parent |
| Multiple | One child inherits from multiple parents |

### A. Single Inheritance

```javascript
class A {
    displayA() {
        console.log("Class A");
    }
}

class B extends A {
    displayB() {
        console.log("Class B");
    }
}

const obj = new B();

obj.displayA();
obj.displayB();
```

### B. Multilevel Inheritance

```javascript
class A {
    showA() {
        console.log("Class A");
    }
}

class B extends A {
    showB() {
        console.log("Class B");
    }
}

class C extends B {
    showC() {
        console.log("Class C");
    }
}

const obj = new C();

obj.showA();
obj.showB();
obj.showC();
```

**Output:**
```text
Class A
Class B
Class C
```

### C. Hierarchical Inheritance

```javascript
class Animal {
    eat() {
        console.log("Eating...");
    }
}

class Dog extends Animal {}

class Cat extends Animal {}

const d = new Dog();
const c = new Cat();

d.eat();
c.eat();
```

Both Dog and Cat inherit from Animal.

### D. Multiple Inheritance

JavaScript does not support multiple inheritance directly through classes.

For example, this is invalid:

```javascript
class C extends A, B { } // SyntaxError
```

However, similar functionality can be achieved using **Mixins** or composition.

---

## 6. Class vs Object

| Class | Object |
|---|---|
| Blueprint | Instance of a class |
| Defines properties and methods | Contains actual property values |
| Created using `class` | Created using `new` |
| Does not represent an individual entity | Represents an individual entity |

Example:

```javascript
class Car {
    constructor(brand) {
        this.brand = brand;
    }
}

const car1 = new Car("Tata");
const car2 = new Car("Hyundai");
```

Here, `Car` is a class, while `car1` and `car2` are objects.

---

## 7. Important Points to Remember

1. Classes were introduced in ES6.
2. A class can have a constructor and multiple methods.
3. A class can inherit another class using `extends`.
4. `super()` calls the parent constructor.
5. Method overriding allows a child class to redefine parent methods.
6. JavaScript classes use strict mode automatically.
7. Class declarations are not hoisted like function declarations.

---

### Practice Questions for Students

Try these 5 questions:

1. Create an `Employee` class with `name`, `salary` and a `display()` method.
2. Create a `Vehicle` parent class and a `Bike` child class. Add a `start()` method to Vehicle and a `ride()` method to Bike.
3. Create a `Person` class and inherit it into `Teacher`. Add a `subject` property using `super()`.
4. Create an `Animal` class with a `sound()` method. Override it in `Dog` and `Cat`.
5. Demonstrate multilevel inheritance using `Person → Employee → Manager`.

