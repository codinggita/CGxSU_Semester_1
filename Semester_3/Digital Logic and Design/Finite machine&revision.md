
# 1. Finite State Machine (FSM)

**Finite State Machine (FSM)** ek sequential system hota hai jo limited yani **finite number of states** mein operate karta hai.

Simple words mein:

> FSM ek aisa system hai jo current condition/state ko remember karta hai aur input ke according next state decide karta hai.

FSM mein mainly ye cheezein hoti hain:

- **States**
- **Input**
- **Next State**
- **Output**
- **State Transition**

Example:

```text
Input → FSM → Output
         |
         ↓
     Next State
```

FSM ko commonly do ways mein represent kiya jata hai:

1. State Table
2. State Diagram

---

# 2. State Table

**State Table** FSM ke behavior ko table ke form mein show karta hai.

Isme generally ye information hoti hai:

- Present State
- Input
- Next State
- Output

### Example

| Present State | Input | Next State | Output |
|---|---:|---|---:|
| A | 0 | A | 0 |
| A | 1 | B | 1 |
| B | 0 | A | 0 |
| B | 1 | B | 1 |

### Iska matlab

Agar current state `A` hai aur input `1` aata hai:

```text
A + 1 → B
```

Aur output `1` hoga.

---

# 3. State Diagram

**State Diagram** FSM ko graphical form mein represent karta hai.

Isme:

- **Circle → State**
- **Arrow → Transition**
- **Arrow ke upar label → Input/Output information**

Example:

```text
      1
A ---------> B
```

Iska matlab:

Agar FSM state `A` mein hai aur input `1` aata hai, to FSM state `B` mein chala jayega.

### Simple Rule

```text
Circle = State

Arrow = State Change / Transition
```

---

# 4. Moore Model

**Moore FSM** mein output sirf **Present State** par depend karta hai.

### Formula

```text
Output = f(Present State)
```

Yani:

```text
Present State
      |
      ↓
    Output
```

Input directly output ko decide nahi karta.

Output generally tab change hota hai jab FSM ka state change hota hai.

### Example

Agar:

```text
State A → Output 0

State B → Output 1
```

To output state ke according decide hoga.

### Yaad rakhne ka trick

```text
MOORE → STATE → OUTPUT
```

---

# 5. Mealy Model

**Mealy FSM** mein output dono cheezon par depend karta hai:

- Present State
- Input

### Formula

```text
Output = f(Present State, Input)
```

Yani:

```text
Present State + Input
          |
          ↓
        Output
```

Input change hone par output bhi immediately change ho sakta hai.

### Yaad rakhne ka trick

```text
MEALY → STATE + INPUT → OUTPUT
```

---

# 6. Moore vs Mealy

| Feature | Moore | Mealy |
|---|---|---|
| Output depends on | Present State | Present State + Input |
| Output change | State change ke saath | Input/state change ke saath |
| Output shown on | States | Transitions |
| Design | Generally simple | Generally more responsive |

### Easy Trick

```text
Moore → State only

Mealy → State + Input
```

---

# 7. Memory Elements

**Memory Elements** digital circuits ke wo parts hote hain jo binary information ko **store** kar sakte hain.

Binary information:

```text
0
1
```

Memory elements store kar sakte hain:

- `0`
- `1`
- Previous state
- Data
- Control information

Sequential circuits mein memory important hoti hai kyunki circuit ko previous information ya state remember karni hoti hai.

---

# 8. Flip-Flop

**Flip-Flop** ek basic memory element hai jo **1 bit** information store karta hai.

Ek flip-flop:

```text
0
```

ya

```text
1
```

store kar sakta hai.

### Common Flip-Flops

- SR Flip-Flop
- D Flip-Flop
- JK Flip-Flop
- T Flip-Flop

Flip-flop ka stored value generally clock aur input conditions ke according change hota hai.

### Important

```text
1 Flip-Flop = 1 Bit Storage
```

---

# 9. Registers

**Register** multiple flip-flops ka group hota hai jo multiple bits store karta hai.

For example:

```text
4 Flip-Flops = 4-bit Register
```

Example:

```text
+----+   +----+   +----+   +----+
| FF |   | FF |   | FF |   | FF |
+----+   +----+   +----+   +----+
   |        |        |        |
  D3       D2       D1       D0
```

### Important Relationship

```text
1 Flip-Flop  → 1 bit
4 Flip-Flops → 4 bits
8 Flip-Flops → 8 bits
```

---

# 10. Types of Registers

Registers ko data input aur output ke according different types mein divide kiya jata hai.

Main types:

1. SISO
2. SIPO
3. PISO
4. PIPO

---

## 10.1 SISO

**SISO = Serial-In Serial-Out**

Isme data:

- Serial form mein enter hota hai
- Serial form mein bahar aata hai

```text
Input
  |
  ↓
[FF] → [FF] → [FF] → [FF]
                         |
                         ↓
                       Output
```

Data ek-ek bit karke move karta hai.

---

## 10.2 SIPO

**SIPO = Serial-In Parallel-Out**

Isme data:

- Serially enter hota hai
- Parallel form mein output milta hai

```text
Serial Input
     |
     ↓
[FF] → [FF] → [FF] → [FF]
  |       |       |       |
  ↓       ↓       ↓       ↓
 D0      D1      D2      D3
```

---

## 10.3 PISO

**PISO = Parallel-In Serial-Out**

Isme:

- Data parallel form mein load hota hai
- Serial form mein output hota hai

```text
D3   D2   D1   D0
 |    |    |    |
 ↓    ↓    ↓    ↓
[FF][FF][FF][FF] → Serial Output
```

---

## 10.4 PIPO

**PIPO = Parallel-In Parallel-Out**

Isme:

- Data parallel mein input hota hai
- Data parallel mein output hota hai

```text
D3   D2   D1   D0
 |    |    |    |
 ↓    ↓    ↓    ↓
[FF][FF][FF][FF]
 |    |    |    |
 ↓    ↓    ↓    ↓
Q3   Q2   Q1   Q0
```

---

# 11. Timing Diagram

**Timing Diagram** digital signals ke changes ko **time ke according** show karta hai.

Isme hum dekh sakte hain:

- Clock
- Input
- Output
- State changes
- Signal transitions

Example:

```text
Clock : __|‾‾|__|‾‾|__|‾‾|__

Input : ___‾‾‾____‾‾‾_______

Output: ______‾‾‾____‾‾‾____
```

Timing diagram se hume pata chalta hai ki **kis time par kaunsa signal change hua**.

---

# 12. Clock Signal

**Clock Signal** ek periodic digital signal hota hai jo sequential circuits ko synchronize karta hai.

Clock ke mainly do levels hote hain:

- High Level
- Low Level

Example:

```text
       High
        ┌──────┐
        │      │
────────┘      └────────
       Low
```

Many flip-flops aur registers clock signal ke according operate karte hain.

---

# 13. Digital System Design

**Digital System Design** ka matlab hai ek digital circuit/system ko design karna jo kisi particular requirement ko perform kare.

Simple design flow:

```text
Problem
   ↓
Specification
   ↓
Inputs & Outputs
   ↓
Design
   ↓
Analysis
   ↓
Verification
   ↓
Implementation
```

---

# 14. Design Methodology

Digital system design ke basic steps:

## Step 1: Problem Define Karna

Sabse pehle decide karte hain ki system ko exactly kya kaam karna hai.

Example:

> Hume ek aisa system banana hai jo input ke according output control kare.

---

## Step 2: Inputs and Outputs Identify Karna

Determine karo:

```text
Input kya hai?
Output kya hona chahiye?
```

Example:

```text
Input → Sensor Signal

Output → Motor Control
```

---

## Step 3: Required Logic Develop Karna

Ab required logic design kiya jata hai.

Isme use ho sakte hain:

- Logic Gates
- Combinational Circuits
- Sequential Circuits
- Flip-Flops
- Registers
- Counters
- FSMs

---

## Step 4: Design and Analysis

Ab circuit/system ka design banaya jata hai.

Uske baad check kiya jata hai:

- Logic correct hai?
- Output expected hai?
- Timing correct hai?
- Circuit properly operate kar raha hai?

---

## Step 5: Verification

Design ko test karke check karte hain ki requirements satisfy ho rahi hain ya nahi.

---

## Step 6: Implementation

Final verified design ko actual hardware mein implement kiya jata hai.

---

# 15. Specification

**Specification** ka matlab hai system ko exactly kya karna hai, ye clearly define karna.

Specification mein define hota hai:

- Required function
- Inputs
- Outputs
- Operating conditions
- Expected behavior
- Requirements

### Simple Example

Agar traffic light controller banana hai, to specification mein define hoga:

```text
Input  → Timer / Sensor

Output → Red, Yellow, Green Lights
```

---

# 16. Design and Implementation

Requirements define karne ke baad system ka design banaya jata hai.

Design mein include ho sakte hain:

- Combinational circuits
- Sequential circuits
- Flip-Flops
- Registers
- Counters
- FSMs
- Control Logic

Design verify hone ke baad usko hardware mein implement kiya ja sakta hai.

---

# 17. Applications in Processors

Digital System Design processors mein bahut important role play karta hai.

Iska use hota hai:

- Arithmetic Units
- Control Units
- Registers
- Memory Interfaces
- Data Processing Circuits
- Instruction Control

Ye components milkar processor ko instructions execute karne aur data process karne mein help karte hain.

---


# 18. Quick Revision

```text
FSM
↓
States + Input + Transition + Output

Moore
↓
Output depends on State

Mealy
↓
Output depends on State + Input

Flip-Flop
↓
1 bit store karta hai

Register
↓
Multiple Flip-Flops

SISO
↓
Serial → Serial

SIPO
↓
Serial → Parallel

PISO
↓
Parallel → Serial

PIPO
↓
Parallel → Parallel

Timing Diagram
↓
Signal vs Time

Clock
↓
Sequential circuits ko synchronize karta hai
```

---

# Conclusion

Digital System Design mein hum digital circuits ko systematically design, analyze, verify aur implement karna seekhte hain.

**FSM** state-based control ke liye useful hai, **flip-flops** information store karte hain, **registers** multiple bits store karte hain, **clock** sequential operations ko synchronize karta hai, aur **timing diagrams** signals ke behavior ko time ke saath samajhne mein help karte hain.

In concepts ka combination processors, embedded systems, control systems aur different digital hardware applications mein use hota hai.
