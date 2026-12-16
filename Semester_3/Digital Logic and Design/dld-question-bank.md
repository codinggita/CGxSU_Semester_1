# Digital Logic and Design: Question Bank

## Section A: 3-Mark Questions (30)

1. Define Digital Logic and Design.
2. Differentiate between analog and digital signals.
3. Why do digital systems use only 0 and 1?
4. What is a logic gate? Name the basic gates.
5. Define base (radix) of a number system. Give the base of binary, octal and hexadecimal.
6. What is a nibble? What is a byte?
7. Convert (25)₁₀ to binary.
8. Convert (101101)₂ to decimal.
9. Convert (347)₈ to decimal.
10. Convert (3B)₁₆ to decimal.
11. Convert (10101111)₂ to hexadecimal.
12. Convert (57)₈ to binary.
13. Perform the binary addition 1011 + 0101.
14. Find the 1's complement of 10110010.
15. Find the 2's complement of 11001100.
16. State the formula for subtraction using 2's complement.
17. Define minterm and maxterm.
18. Write the canonical SOP for F(A,B) = Σm(0,3).
19. Simplify F = AB + AB'.
20. State De Morgan's theorem for (A + B + C)'.
21. Write the truth table of an XNOR gate.
22. Why are NAND and NOR called universal gates?
23. Implement a NOT gate using only a NOR gate.
24. State the grouping rules for K-map cells (group sizes and adjacency).
25. Write the Boolean expression for a 2:1 MUX.
26. Write the Boolean expressions for a 1:2 DEMUX.
27. Write the Boolean expressions for Y1 and Y0 of a 4-to-2 encoder.
28. Differentiate between a latch and a flip-flop.
29. Calculate the output frequency of a 2-bit counter with a 1000 Hz clock.

## Section B: 6-Mark Questions (20)

1. Explain the relationship Logic Gates → Digital Circuits → ALU → CPU → Computer. Why is DLD important for computer organization?
2. Explain positional notation with examples for binary, octal and hexadecimal. Convert 101.101₂ to decimal.
3. Convert (300)₁₀ to hexadecimal and (125)₁₀ to octal, showing all steps.
4. Convert (753)₈ to hexadecimal using binary as the intermediate step. Also convert (2F)₁₆ to octal.
5. Perform 1010 − 0011 using 2's complement. Then perform 0011 − 0101 and explain the result.
6. Explain why complements are used in digital arithmetic. Compare 1's and 2's complement with examples.
7. Differentiate between SOP and POS. Convert the truth table with F = 1 at rows (0, 2) into both canonical SOP and POS for two variables.
8. Simplify using Boolean laws: (a) AB + A'C + BC (b) (A + B)(A + B') (c) A(A + B) + AB.
9. Find the canonical POS for F(A,B,C) = ΠM(0,2,6) and express the same function in Σm form.
10. Explain all seven logic gates with Boolean expressions and truth tables.
11. Implement AND, OR and NOT gates using only NAND gates. Draw the circuits.
12. Implement AND, OR and NOT gates using only NOR gates. Draw the circuits.
13. Simplify F(A,B,C) = Σm(3,5,6,7) using a K-map.
14. Simplify F(A,B,C,D) = Σm(0,1,2,3,8,9,10,11) using a 4-variable K-map.
15. Explain the 4:1 MUX with truth table, Boolean expression and working. How can it be built using 2:1 MUXes?
16. Explain the 1:4 DEMUX with truth table and Boolean expressions. Differentiate between a MUX and a DEMUX.
17. Explain the 8-to-3 encoder with truth table and Boolean expressions. What problem occurs if more than one input is active?
18. Explain the 3-to-8 decoder with truth table and Boolean expressions. List its applications.
19. Explain SR, JK, D and T flip-flops with characteristic tables and characteristic equations.
20. Differentiate between asynchronous and synchronous counters. Explain MOD-N counters and find the number of flip-flops required for a MOD-10 counter. Name the four types of shift registers.

---

# Additional Questions

## Section A: 3-Mark Questions

### Introduction to Digital Logic and Design

30. What is logic in digital circuits? Explain with the example of a login that needs a correct password AND a correct OTP.
31. List any four areas of computer science for which DLD provides the foundation.

### Number Systems

32. Find the decimal value of (2AF)₁₆ using positional notation.
33. Why does one octal digit correspond to 3 bits and one hexadecimal digit to 4 bits?
34. Give one use each of the binary, decimal and hexadecimal number systems.

### Number System Conversions

35. Convert (72)₁₀ to binary.
36. Convert (2FA)₁₆ to decimal.
37. Convert (110101101)₂ to octal.
38. Convert (7C)₁₆ to binary.
39. Convert (526)₈ to decimal.
40. Convert (A5)₁₆ to octal.

### Binary Arithmetic and Complements

41. Perform the binary subtraction 1101 − 0101.
42. Perform 1100₂ ÷ 10₂ and verify the result in decimal.
43. Perform the binary addition 11010 + 10101.
44. Find the 2's complement of 10101010.

### Boolean Algebra

45. State the identity, null, idempotent and complement laws of Boolean algebra.
46. State the absorption laws and prove that A + AB = A.
47. Verify (AB)' = A' + B' using a truth table.
48. Evaluate A'B + BC for A = 1, B = 1, C = 0.

### Canonical Forms and Boolean Simplification

49. Write the canonical POS expression for F(A,B) = ΠM(0,3).
50. Simplify (A + B)(A + C) using the rule (X + Y)(X + Z) = X + YZ.
51. Write the canonical SOP expression for F(A,B,C) = Σm(1,4,7).
52. Express F(A,B,C) = Σm(1,2,3,6,7) in ΠM form.

### Logic Gates and Universal Gates

53. Write the Boolean expressions and truth tables of the NAND and NOR gates.
54. Calculate (0 + 0)' and 1 ⊕ 1.
55. Implement a NOT gate using only a NAND gate.

### Karnaugh Maps

56. Simplify F(A,B) = Σm(2,3) using a K-map.
57. Simplify F(A,B,C,D) = Σm(0,1,2,3) using a K-map.
58. Draw the minterm positions of a 3-variable K-map. Why is Gray code order used?

### Adders and Subtractors

59. Differentiate between a half adder and a full adder.
60. Write the Boolean expressions for Sum and Cout of a full adder.
61. Write the truth table of a half subtractor.
62. Find the Difference and Bout of a full subtractor when A = 0, B = 1 and Bin = 0.

### Multiplexers and Demultiplexers

63. How many select lines are needed for a 16:1 MUX? State the general rule.
64. List the gates required to build a 2:1 MUX and a 1:2 DEMUX.
65. Give three applications each of multiplexers and demultiplexers.

### Encoders and Decoders

66. Differentiate between an encoder and a decoder.
67. Write the Boolean expressions for the outputs of a 2-to-4 decoder.
68. A decoder has n input lines. How many output lines can it have? How many outputs does a 4-input decoder have?
69. List any three applications of encoders.

### Sequential Logic Circuits (Latches and Flip-Flops)

70. Write the characteristic equations of the SR and JK flip-flops.
71. What is an excitation table? How is it different from a characteristic table?
72. How is a T flip-flop obtained from a JK flip-flop?
73. What does X (don't care) mean in an excitation table?

### Counters and Shift Registers

74. Find the minimum number of flip-flops required for a MOD-6 counter and a MOD-20 counter.
75. A 3-bit binary counter is driven by a 16 kHz clock. Find the output frequency.
76. What is a universal shift register? List the four operations it can perform.
77. Differentiate between an up counter and a down counter with a 3-bit example of each.

### State Diagrams and State Tables

78. Define state table and state diagram.
79. Write the state table of a MOD-4 counter.
80. In a state diagram, what does an arrow labelled 1 from state A to state B mean?

### Finite State Machines and Revision

81. What is a finite state machine (FSM)? List its main elements.
82. Differentiate between the Moore and Mealy models.
83. What is a memory element? Why do sequential circuits need memory?
84. What is a register? How many flip-flops are needed for an 8-bit register?
85. Define specification in digital system design. Give an example.

## Section B: 6-Mark Questions

### Introduction to Digital Logic and Design

21. Explain the AND, OR and NOT gates with truth tables. Show how the AND operation decides whether to allow a login that needs both a correct password and a correct OTP.

### Number Systems

22. Compare the decimal, binary, octal and hexadecimal number systems by base, symbols and use. Find the number of combinations possible with 6 bits and 8 bits, and state the range of values 8 bits can represent.
23. Convert 1101.11₂ and 110.011₂ to decimal using positional notation, showing the weight of each position.

### Number System Conversions

24. Convert (725)₈ to decimal and then to binary. Also convert (3AF)₁₆ to decimal and then to binary.
25. Convert (1101011011)₂ to hexadecimal and to octal. Also convert (125)₈ to hexadecimal using binary as the intermediate step.

### Binary Arithmetic and Complements

26. Perform 10110 − 00111 using 2's complement and verify the result in decimal. Then perform 0010 − 0111 using 4-bit 2's complement and interpret the result.
27. Explain binary multiplication and division with examples. Perform 1011 × 101 and 1111 ÷ 11.

### Boolean Algebra

28. State and verify both De Morgan's theorems using truth tables. Extend both theorems to three variables.
29. Simplify the following, naming the Boolean law used at each step: (a) AB + A'B (b) A + AB + AC (c) (A + B)' + (A + B).

### Canonical Forms and Boolean Simplification

30. For F(A,B,C) = Σm(0,1,4,5,6,7), write the canonical SOP and canonical POS expressions, and simplify the function.
31. For F(A,B,C) = Σm(0,2,5,7), write the canonical SOP expression, express the function in ΠM form and simplify it.

### Logic Gates and Universal Gates

32. Draw the circuit for F = (AB)' + (A ⊕ B) using basic gates. Build its truth table and identify the single gate it is equivalent to.

### Karnaugh Maps

33. Simplify using K-maps: (a) F(A,B,C) = Σm(0,2,4,6) (b) F(A,B,C,D) = Σm(0,1,4,5).
34. Simplify using K-maps: (a) F(A,B,C,D) = Σm(4,5,6,7) (b) F(A,B,C,D) = Σm(4,5,6,7,12,13,14,15) (c) F(A,B) = ΠM(0,2) using POS grouping.

### Adders and Subtractors

35. Explain the half adder with truth table, Boolean expressions and logic circuit. Explain how a full adder is built using two half adders and one OR gate.
36. Construct the truth table of a full adder and write the expressions Sum = A ⊕ B ⊕ Cin and Cout = AB + ACin + BCin. Find Sum and Cout for A = 1, B = 1, Cin = 0.
37. Explain the full subtractor with truth table and Boolean expressions. Compare the half adder, full adder, half subtractor and full subtractor by inputs, outputs and operation.

### Multiplexers and Demultiplexers

38. Explain the 2:1 MUX with truth table, Boolean expression and logic circuit using basic gates. Explain the 1:2 DEMUX in the same way.

### Encoders and Decoders

39. Explain the 4-to-2 encoder with truth table, Boolean expressions and logic circuit. Then explain the 2-to-4 decoder with truth table and Boolean expressions.

### Sequential Logic Circuits (Latches and Flip-Flops)

40. Write the excitation tables of the SR, JK, D and T flip-flops. Show that D = Q(next) and T = Q ⊕ Q(next).
41. Explain the NOR-based SR latch with its truth table and characteristic equation. Why is S = R = 1 forbidden, and how do the D and JK flip-flops avoid this problem?

### Counters and Shift Registers

42. Explain the SISO, SIPO, PISO and PIPO shift registers with block diagrams. Explain the operations of a universal shift register.
43. Explain up, down and up/down counters with 3-bit count sequences. Find the number of flip-flops needed for MOD-5, MOD-12 and MOD-32 counters, and the output frequency of a 4-bit counter driven by a 32 kHz clock.

### State Diagrams and State Tables

44. Draw the state diagram for the state table below. Starting in state A, find the sequence of states and outputs for the input sequence 1, 1, 0, 1.

    | Present State | Input | Next State | Output |
    |---|---|---|---|
    | A | 0 | A | 0 |
    | A | 1 | B | 1 |
    | B | 0 | A | 0 |
    | B | 1 | B | 1 |

45. Explain the relationship between state tables and state diagrams. Draw the state diagram and write the state table for a 3-bit up counter (000 → 001 → … → 111 → 000).

### Finite State Machines and Revision

46. Explain the Moore and Mealy models of a finite state machine with output formulas and a comparison table.
47. Explain the steps of the digital system design methodology from problem definition to implementation. Write the specification for a traffic light controller.
48. Explain memory elements, flip-flops and registers. Describe the role of the clock signal and timing diagrams in sequential circuits.
