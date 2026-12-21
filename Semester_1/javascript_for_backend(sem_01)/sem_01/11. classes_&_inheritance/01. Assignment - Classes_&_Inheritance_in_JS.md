# JavaScript – Classes & Inheritance: Student Assignments  


**Format for every section**  
- **Q1 & Q2**: Debug the code + Guess the output of the corrected version  
- **Q3**: Theoretical question  
- **Q4 & Q5**: Practical coding questions  

---

### 1. What is a Class in JavaScript?

**Q1. Debug the code & Guess the output**  
```javascript
class Laptop {
    constructor(brand, ram) {
        brand = brand;
        ram = ram;
    }
    showSpecs() {
        console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
    }
}
const l1 = Laptop("HP", 16);
l1.showSpecs();
```

**Q2. Debug the code & Guess the output**  
```javascript
class Temperature {
    constructor(celsius) {
        this.celsius = celsius;
    }
    toFahrenheit {
        return (this.celsius * 9/5) + 32;
    }
}
const t = new Temperature(25);
console.log(t.toFahrenheit());
```

**Q3. Theoretical**  
What is the difference between a class declaration and creating objects from it? Explain the role of the `constructor` and why methods defined inside a class are shared among all instances.

**Q4. Practical**  
Create a class `MovieTicket` with properties `movieName`, `seatNumber`, and `price`. Add a method `printTicket()` that displays all details. Create three ticket objects and print their information.

**Q5. Practical**  
Create a class `WaterBottle` with properties `brand` and `capacityInLitres`. Add a method `isReusable()` that returns `true` if capacity is greater than 1 litre, otherwise `false`. Create two objects and display the result of the method for each.

---

### 2. What is Inheritance?

**Q1. Debug the code & Guess the output**  
```javascript
class Appliance {
    constructor(name) {
        this.name = name;
    }
    turnOn() {
        console.log(`${this.name} is now ON`);
    }
}
class Fan extends Appliance {
    rotate() {
        console.log(`${this.name} is rotating`);
    }
}
const f = new Fan();
f.turnOn();
f.rotate();
```

**Q2. Debug the code & Guess the output**  
```javascript
class Instrument {
    constructor(type) {
        this.type = type;
    }
}
class Guitar extends Instrument {
    play() {
        console.log(`Playing the ${this.type}`);
    }
}
const g = new Guitar("Acoustic");
g.play();
console.log(g.type);
```

**Q3. Theoretical**  
Explain the concept of inheritance and the purpose of the `extends` keyword. How does a child class gain access to the properties and methods of its parent class?

**Q4. Practical**  
Create a parent class `Furniture` with a method `materialInfo()` that prints “Made of wood”. Create a child class `Chair` that inherits from `Furniture` and adds a method `hasArmrest()`. Create an object of `Chair` and call both methods.

**Q5. Practical**  
Create a parent class `Account` with properties `username` and `email`. Create a child class `PremiumAccount` that inherits from `Account` and adds a property `subscriptionPlan`. Create an object and demonstrate access to both parent and child members.

---

### 3. What is super() in JavaScript?

**Q1. Debug the code & Guess the output**  
```javascript
class Device {
    constructor(brand) {
        this.brand = brand;
    }
}
class Smartphone extends Device {
    constructor(brand, os) {
        this.os = os;
        this.brand = brand;
    }
    info() {
        console.log(`${this.brand} runs on ${this.os}`);
    }
}
const s = new Smartphone("OnePlus", "Android");
s.info();
```

**Q2. Debug the code & Guess the output**  
```javascript
class Food {
    constructor(name) {
        this.name = name;
    }
}
class Pizza extends Food {
    constructor(name, size) {
        super();
        this.size = size;
    }
    order() {
        console.log(`Ordered ${this.size} ${this.name}`);
    }
}
const p = new Pizza("Margherita", "Large");
p.order();
```

**Q3. Theoretical**  
Why must `super()` be called before using `this` inside a child class constructor? What error occurs if `super()` is omitted when the child class defines its own constructor?

**Q4. Practical**  
Create a parent class `Course` with properties `title` and `duration`. Create a child class `OnlineCourse` that adds a property `platform`. Use `super()` correctly and add a method `showCourseInfo()`. Create an object and display all details.

**Q5. Practical**  
Create a parent class `VehiclePart` with `partName` and `cost`. Create a child class `Engine` that adds `horsePower`. Use `super()` and write a method that prints all three values. Demonstrate with an object.

---

### 4. Method Overriding

**Q1. Debug the code & Guess the output**  
```javascript
class MediaPlayer {
    play() {
        console.log("Playing media...");
    }
}
class VideoPlayer extends MediaPlayer {
    play() {
        console.log("Playing video with subtitles");
    }
}
const v = new VideoPlayer();
v.play();
MediaPlayer.prototype.play.call(v);
```

**Q2. Debug the code & Guess the output**  
```javascript
class NotificationService {
    send() {
        console.log("Sending notification");
    }
}
class PushNotification extends NotificationService {
    send() {
        super.send();
        console.log("Push notification delivered");
    }
}
const n = new PushNotification();
n.send();
```

**Q3. Theoretical**  
What is method overriding? How can a child class still invoke the parent version of an overridden method? Give a practical reason why overriding is useful.

**Q4. Practical**  
Create a parent class `Transport` with a method `move()`. Create child classes `Train` and `Airplane` that override `move()` with their own messages. Create objects of both and call `move()`.

**Q5. Practical**  
Create a parent class `Report` with a method `generate()`. Override it in `PDFReport` and `ExcelReport`. In both child classes, first call the parent method using `super` and then print a specific message. Show the output.

---

### 5. Types of Inheritance in JavaScript

**Q1. Debug the code & Guess the output**  
```javascript
class X {
    showX() { console.log("X"); }
}
class Y extends X {
    showY() { console.log("Y"); }
}
class Z extends X, Y {
    showZ() { console.log("Z"); }
}
const obj = new Z();
obj.showX();
```

**Q2. Debug the code & Guess the output**  
```javascript
class Machine {
    power() { console.log("Power ON"); }
}
class Computer extends Machine {
    boot() { console.log("Booting OS"); }
}
class Laptop extends Computer {
    fold() { console.log("Laptop folded"); }
}
const l = new Laptop();
l.power();
l.boot();
l.fold();
```

**Q3. Theoretical**  
Name the inheritance types that JavaScript classes support. Why is multiple inheritance using `extends` not allowed, and what techniques can be used to achieve similar behaviour?

**Q4. Practical**  
Demonstrate multilevel inheritance with the structure:  
`Gadget → Phone → SmartPhone`  
Each class should have one unique method. Create a `SmartPhone` object and call methods from all three levels.

**Q5. Practical**  
Demonstrate hierarchical inheritance: Create a parent class `Document` with a method `open()`. Create two child classes `PDF` and `Word` that inherit from `Document` and add their own methods. Create objects of both children and show they can access the parent method.

---

### 6. Class vs Object

**Q1. Debug the code & Guess the output**  
```javascript
class Camera {
    constructor(megapixels) {
        this.megapixels = megapixels;
    }
}
const c1 = Camera(48);
console.log(c1.megapixels);
```

**Q2. Debug the code & Guess the output**  
```javascript
class Pen {
    constructor(color) {
        this.color = color;
    }
}
const p1 = new Pen("Blue");
const p2 = p1;
p2.color = "Black";
console.log(p1.color);
console.log(p2.color);
```

**Q3. Theoretical**  
Differentiate between a class and an object in terms of purpose, memory allocation, and creation. Can multiple objects of the same class have different property values? Justify your answer.

**Q4. Practical**  
Create a class `Watch` with properties `brand` and `type` (analog/digital). Create three different objects with unique values and print the details of each to show independent state.

**Q5. Practical**  
Create a class `Scoreboard` with a property `score` initialized to 0 and methods `addPoints(points)` and `getScore()`. Create two separate objects, update their scores independently, and prove that one object’s score does not affect the other.

---
