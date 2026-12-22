# Data Structures and Algorithms

**Practice Questions with Answers**

---

## Unit 1: Introduction to Data Structures

### Q1. Define data structure. Write the difference between linear and non-linear data structures with examples. [3 Marks]

**Answer:**

**Data Structure:**

- A data structure is a way to store and arrange data in memory so that we can use it easily and quickly.
- Example: Array, Stack, Queue, Linked List, Tree, Graph.

**Difference between Linear and Non-linear Data Structure:**

| Linear Data Structure | Non-linear Data Structure |
|---|---|
| Data is stored one after another in a line. | Data is stored in a hierarchy or network form. |
| Each element has one previous and one next element. | One element can be connected to many elements. |
| Easy to use and implement. | Harder to use and implement. |
| All elements can be visited in one single run. | All elements cannot be visited in one single run. |
| Example: Array, Stack, Queue, Linked List. | Example: Tree, Graph. |

### Q2. What is a data type? Differentiate between primitive and non-primitive data types. [3 Marks]

**Answer:**

**Data Type:**

- A data type tells what kind of value a variable can store. Example: int stores whole numbers.

**Difference:**

| Primitive Data Type | Non-primitive Data Type |
|---|---|
| Basic data types given by the language. | Made by using primitive data types. |
| Stores only one value. | Can store many values. |
| Size is fixed. | Size can be fixed or can change. |
| Example: int, float, char, double. | Example: Array, Structure, Stack, Linked List. |

### Q3. What is a string? Explain any three string operations with examples. [3 Marks]

**Answer:**

**String:**

- A string is a group of characters. Example: "Hello".
- In C++, a string ends with a special character '\0' (null character).

**String Operations:**

1. Concatenation: Joining two strings into one. Example: "Hello" + "World" = "HelloWorld".
2. Comparison: Checking whether two strings are same or not. Example: "abc" and "abc" are equal.
3. Substring: Taking a small part of a string. Example: substring of "Computer" from position 0, length 4 = "Comp".
4. Length: Counting the number of characters. Example: length of "India" = 5.

### Q4. What is an array? Explain a linear (one-dimensional) array and its representation in memory with an example. [6 Marks]

**Answer:**

**Array:**

- An array is a collection of elements of the same data type.
- All elements are stored in continuous (side by side) memory locations.
- Each element is accessed using an index number. Index starts from 0.

**Linear Array:**

- A linear array has only one row of elements, so it is also called a one-dimensional array.
- Declaration: int a[5];  This array can store 5 integers.

**Representation in Memory:**

- Suppose the array starts at address 1000 and each int takes 4 bytes.

![array](images/array.png)

- Address of any element:  Address of a[i] = Base address + (i × size of one element)
- Example: Address of a[3] = 1000 + (3 × 4) = 1012.

### Q5. Explain linear search and binary search. Search 30 in the list 10, 20, 30, 40, 50 using binary search. [6 Marks]

**Answer:**

**Linear Search:**

- In linear search, we check each element one by one from the start.
- If the element is found, we stop. Otherwise we go to the next element.
- The list can be sorted or unsorted.

**Algorithm (Linear Search):**

1. Start from the first element (i = 0).
2. If a[i] == key, print "Found" and stop.
3. Else increase i by 1.
4. Repeat till the end of the array.
5. If not found, print "Not Found".

**Binary Search:**

- Binary search works only on a sorted list.
- It checks the middle element and cuts the list into half every time.

**Algorithm (Binary Search):**

1. Set low = 0 and high = n − 1.
2. Find mid = (low + high) / 2.
3. If a[mid] == key, element is found. Stop.
4. If key < a[mid], set high = mid − 1.
5. If key > a[mid], set low = mid + 1.
6. Repeat steps 2 to 5 while low <= high.

**Example: Search 30 in 10, 20, 30, 40, 50**

| Index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Value | 10 | 20 | 30 | 40 | 50 |

| Step | low | high | mid | a[mid] | Result |
|---|---|---|---|---|---|
| 1 | 0 | 4 | 2 | 30 | 30 == 30, Found |

- So, 30 is found at index 2 (position 3).

### Q6. Write a C++ program to search an element in an array using linear search. [6 Marks]

**Answer:**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[50], n, key, i, found = 0;

    cout << "Enter number of elements: ";
    cin >> n;

    cout << "Enter elements: ";
    for (i = 0; i < n; i++)
        cin >> a[i];

    cout << "Enter element to search: ";
    cin >> key;

    for (i = 0; i < n; i++) {
        if (a[i] == key) {
            cout << "Element found at position " << i + 1;
            found = 1;
            break;
        }
    }

    if (found == 0)
        cout << "Element not found";

    return 0;
}
```

**Output:**

```text
Enter number of elements: 5
Enter elements: 10 20 30 40 50
Enter element to search: 40
Element found at position 4
```

### Q7. What is recursion? Write a C++ program to find the factorial of a number using recursion. [6 Marks]

**Answer:**

**Recursion:**

- When a function calls itself, it is called recursion.
- Every recursive function must have a stopping condition (base condition). Otherwise it will run forever.
- Example: factorial, Tower of Hanoi.

**How factorial works:**

- fact(4) = 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1) = 4 × 3 × 2 × 1 = 24

**Program:**

```cpp
#include <iostream>
using namespace std;

int fact(int n) {
    if (n == 0 || n == 1)      // base condition
        return 1;
    return n * fact(n - 1);    // function calls itself
}

int main() {
    int n;
    cout << "Enter a number: ";
    cin >> n;
    cout << "Factorial = " << fact(n);
    return 0;
}
```

**Output:**

```text
Enter a number: 5
Factorial = 120
```

### Q8. Explain the Tower of Hanoi problem. Show the steps for 3 disks. [6 Marks]

**Answer:**

**Tower of Hanoi:**

- It is a puzzle with 3 rods (A, B, C) and some disks of different sizes.
- All disks are on rod A. Biggest disk is at the bottom.
- We have to move all disks from rod A to rod C using rod B.

**Rules:**

1. Only one disk can be moved at a time.
2. Only the top disk can be moved.
3. A bigger disk cannot be placed on a smaller disk.

![hanoi](images/hanoi.png)

**Steps for 3 disks (A = Source, B = Auxiliary, C = Destination):**

| Move | Disk | From | To |
|---|---|---|---|
| 1 | Disk 1 | A | C |
| 2 | Disk 2 | A | B |
| 3 | Disk 1 | C | B |
| 4 | Disk 3 | A | C |
| 5 | Disk 1 | B | A |
| 6 | Disk 2 | B | C |
| 7 | Disk 1 | A | C |

- Total moves = 2ⁿ − 1 = 2³ − 1 = 7.
- Tower of Hanoi is solved using recursion.

### Q9. What is a pointer? What is a record? Explain with examples. [3 Marks]

**Answer:**

**Pointer:**

- A pointer is a variable that stores the address of another variable.
- Example: int a = 10;  int \*p = &a;  Here p stores the address of a.

![pointer](images/pointer.png)

**Record:**

- A record is a group of related data items of different types. In C++, a record is made using a structure.

```cpp
struct Student {
    int roll;
    char name[20];
    float marks;
};
```

- Here roll, name and marks together make one record of a student.

### Q10. What is performance analysis of an algorithm? Explain time complexity and space complexity. [3 Marks]

**Answer:**

- Performance analysis means checking how good an algorithm is.
- We check how much time and how much memory the algorithm needs.

**Time Complexity:**

- It is the amount of time an algorithm takes to run.
- Example: Linear search takes O(n) time. Binary search takes O(log n) time.

**Space Complexity:**

- It is the amount of memory an algorithm needs to run.
- Example: An array of n elements needs O(n) space.

---

## Unit 2: Linked List, Stack and Queue

### Q1. What is a stack? Explain PUSH and POP operations with algorithm. [3 Marks]

**Answer:**

**Stack:**

- A stack is a linear data structure that follows LIFO (Last In First Out).
- Insertion and deletion are done from one end only, called TOP.
- Example: A pile of plates. The last plate kept is taken first.

![stack](images/stack.png)

**PUSH (Insert):**

1. If top == MAX − 1, print "Stack Overflow" and stop.
2. Else top = top + 1.
3. stack[top] = item.

**POP (Delete):**

1. If top == −1, print "Stack Underflow" and stop.
2. Else item = stack[top].
3. top = top − 1.

### Q2. Differentiate between stack and queue. [3 Marks]

**Answer:**

| Stack | Queue |
|---|---|
| Follows LIFO (Last In First Out). | Follows FIFO (First In First Out). |
| Insertion and deletion at one end (TOP). | Insertion at REAR and deletion at FRONT. |
| Insert is called PUSH, delete is called POP. | Insert is called Enqueue, delete is called Dequeue. |
| Uses one pointer: top. | Uses two pointers: front and rear. |
| Example: Pile of plates. | Example: Line at a ticket counter. |

### Q3. Write a C++ program to implement a stack using an array with PUSH, POP and DISPLAY operations. [6 Marks]

**Answer:**

```cpp
#include <iostream>
using namespace std;
#define MAX 5

int stack[MAX], top = -1;

void push(int x) {
    if (top == MAX - 1)
        cout << "Stack Overflow" << endl;
    else {
        top++;
        stack[top] = x;
        cout << x << " pushed" << endl;
    }
}

void pop() {
    if (top == -1)
        cout << "Stack Underflow" << endl;
    else {
        cout << stack[top] << " popped" << endl;
        top--;
    }
}

void display() {
    if (top == -1)
        cout << "Stack is empty" << endl;
    else {
        cout << "Stack: ";
        for (int i = top; i >= 0; i--)
            cout << stack[i] << " ";
        cout << endl;
    }
}

int main() {
    int choice, x;
    while (1) {
        cout << "1.Push 2.Pop 3.Display 4.Exit" << endl;
        cout << "Enter choice: ";
        cin >> choice;
        switch (choice) {
            case 1: cout << "Enter value: ";
                    cin >> x;
                    push(x);
                    break;
            case 2: pop(); break;
            case 3: display(); break;
            case 4: return 0;
            default: cout << "Invalid choice" << endl;
        }
    }
}
```

### Q4. What is a stack? Explain any three applications of stack. [6 Marks]

**Answer:**

**Stack:**

- A stack is a linear data structure that follows LIFO (Last In First Out).
- PUSH adds an element at the top. POP removes an element from the top.

**Applications of Stack:**

1. Expression conversion: Infix to postfix and infix to prefix conversion is done using a stack.
2. Expression evaluation: Postfix expressions are solved using a stack.
3. Function calls and recursion: The computer stores function calls in a stack.
4. Undo operation: In editors, the last action is undone first.
5. Reversing a string: Push all characters, then pop them to get the reverse.

### Q5. Convert the infix expression A + B \* C into postfix form using a stack. [3 Marks]

**Answer:**

- Rule: \* and / have higher priority than + and −.
- Operands (A, B, C) go directly to output. Operators go into the stack.

| Symbol | Stack | Postfix (Output) |
|---|---|---|
| A |   | A |
| + | + | A |
| B | + | A B |
| \* | + \* | A B |
| C | + \* | A B C |
| End |   | A B C \* + |

- Answer: Postfix = A B C \* +
- Example 2: (A + B) \* C  →  Postfix = A B + C \*

### Q6. Evaluate the postfix expression 2 3 4 \* + using a stack. [3 Marks]

**Answer:**

- Rule: Push numbers. When an operator comes, pop two numbers, solve, and push the result.

| Symbol | Action | Stack |
|---|---|---|
| 2 | Push 2 | 2 |
| 3 | Push 3 | 2 3 |
| 4 | Push 4 | 2 3 4 |
| \* | Pop 4 and 3, 3 \* 4 = 12, push 12 | 2 12 |
| + | Pop 12 and 2, 2 + 12 = 14, push 14 | 14 |

- Answer = 14

### Q7. What is a queue? Explain insert and delete operations on a simple queue. [3 Marks]

**Answer:**

**Queue:**

- A queue is a linear data structure that follows FIFO (First In First Out).
- Insertion is done at REAR and deletion is done at FRONT.
- Example: People standing in a line at a ticket counter.

![queue](images/queue.png)

**Insert (Enqueue):**

1. If rear == MAX − 1, print "Queue Overflow" and stop.
2. If front == −1, set front = 0.
3. rear = rear + 1.
4. queue[rear] = item.

**Delete (Dequeue):**

1. If front == −1 or front > rear, print "Queue Underflow" and stop.
2. item = queue[front].
3. front = front + 1.

### Q8. What is a linked list? Explain singly linked list and doubly linked list with diagrams. Write applications of linked list. [6 Marks]

**Answer:**

**Linked List:**

- A linked list is a linear data structure made of nodes.
- Nodes are not stored side by side in memory. Each node is connected to the next node using a pointer.
- The first node is pointed by head. The last node points to NULL.

**1. Singly Linked List:**

- Each node has two parts: data and next.
- next stores the address of the next node.
- We can move only in forward direction.

![sll](images/sll.png)

**2. Doubly Linked List:**

- Each node has three parts: prev, data and next.
- prev stores the address of the previous node. next stores the address of the next node.
- We can move in both forward and backward direction.

![dll](images/dll.png)

**Applications of Linked List:**

1. To make stack and queue.
2. To store a list whose size changes (dynamic memory).
3. Image viewer and music playlist (next and previous).
4. To represent graphs (adjacency list).

### Q9. Write a C++ program to create a singly linked list and display its elements. [6 Marks]

**Answer:**

```cpp
#include <iostream>
using namespace std;

struct Node {
    int data;
    Node *next;
};

int main() {
    Node *head = NULL, *temp = NULL, *newNode;
    int n, i;

    cout << "Enter number of nodes: ";
    cin >> n;

    for (i = 0; i < n; i++) {
        newNode = new Node;
        cout << "Enter data: ";
        cin >> newNode->data;
        newNode->next = NULL;

        if (head == NULL)
            head = newNode;        // first node
        else
            temp->next = newNode;  // link to last node
        temp = newNode;
    }

    cout << "Linked List: ";
    temp = head;
    while (temp != NULL) {
        cout << temp->data << " -> ";
        temp = temp->next;
    }
    cout << "NULL";
    return 0;
}
```

**Output:**

```text
Enter number of nodes: 3
Enter data: 10   Enter data: 20   Enter data: 30
Linked List: 10 -> 20 -> 30 -> NULL
```

### Q10. Explain insertion at the beginning and deletion from the beginning in a singly linked list. [6 Marks]

**Answer:**

**Insertion at the Beginning:**

1. Create a new node.
2. Put data in the new node.
3. newNode->next = head.
4. head = newNode.

- Example: Insert 5 in the list 10 → 20.

![sllins](images/sllins.png)

**Deletion from the Beginning:**

1. If head == NULL, print "List is empty" and stop.
2. temp = head.
3. head = head->next.
4. Delete temp.

- Example: Delete from 5 → 10 → 20. After deletion list is 10 → 20.

### Q11. Differentiate between array and linked list. [3 Marks]

**Answer:**

| Array | Linked List |
|---|---|
| Elements are stored side by side in memory. | Nodes are stored anywhere in memory. |
| Size is fixed. | Size can increase or decrease. |
| Elements are accessed directly using index. | Nodes are accessed one by one from head. |
| Insertion and deletion are slow. | Insertion and deletion are easy. |
| No extra memory for pointers. | Extra memory is needed for pointers. |

---

## Unit 3: Trees and Graphs

### Q1. Define: (i) Tree (ii) Binary tree (iii) Root node (iv) Leaf node [3 Marks]

**Answer:**

![treeterms](images/treeterms.png)

1. Tree: A tree is a non-linear data structure in which data is stored in a parent–child (hierarchy) form.
2. Binary tree: A tree in which each node has at most 2 children (left child and right child).
3. Root node: The first (top) node of the tree. It has no parent. In the figure, A is the root.
4. Leaf node: A node which has no child. In the figure, D, E and F are leaf nodes.

### Q2. What is a graph? Explain the terms: Vertex, Edge, Degree, Path, Cycle and Adjacent node. [6 Marks]

**Answer:**

**Graph:**

- A graph is a non-linear data structure made of vertices (nodes) and edges (lines).
- G = (V, E), where V is the set of vertices and E is the set of edges.

![graph1](images/graph1.png)

**Terms (from the figure):**

1. Vertex: A point or node of the graph. Example: A, B, C, D, E.
2. Edge: A line that joins two vertices. Example: A–B.
3. Degree: Number of edges connected to a vertex. Example: Degree of D = 3.
4. Path: A sequence of vertices from one vertex to another. Example: A → B → D → E.
5. Cycle: A path that starts and ends at the same vertex. Example: A → B → D → C → A.
6. Adjacent node: Two vertices joined by an edge. Example: A and B are adjacent.

### Q3. What is a Binary Search Tree (BST)? Construct a BST by inserting 50, 30, 70, 20, 40, 60. [3 Marks]

**Answer:**

**Binary Search Tree:**

- A BST is a binary tree in which:
- Values smaller than the root are stored in the left subtree.
- Values greater than the root are stored in the right subtree.

**Construction:**

1. 50 is the first value, so it becomes the root.
2. 30 < 50, so 30 goes to the left of 50.
3. 70 > 50, so 70 goes to the right of 50.
4. 20 < 50 and 20 < 30, so 20 goes to the left of 30.
5. 40 < 50 and 40 > 30, so 40 goes to the right of 30.
6. 60 > 50 and 60 < 70, so 60 goes to the left of 70.

![bst1](images/bst1.png)

### Q4. Explain Inorder, Preorder and Postorder traversal of a binary tree with an example. [6 Marks]

**Answer:**

- Traversal means visiting every node of the tree one time.

![trav](images/trav.png)

**1. Inorder (Left – Root – Right):**

1. Visit the left subtree.
2. Visit the root.
3. Visit the right subtree.

- Inorder: D B E A C

**2. Preorder (Root – Left – Right):**

1. Visit the root.
2. Visit the left subtree.
3. Visit the right subtree.

- Preorder: A B D E C

**3. Postorder (Left – Right – Root):**

1. Visit the left subtree.
2. Visit the right subtree.
3. Visit the root.

- Postorder: D E B C A

### Q5. Construct a BST for 40, 20, 60, 10, 30 and write its Inorder, Preorder and Postorder traversal. [6 Marks]

**Answer:**

**Construction:**

1. 40 becomes the root.
2. 20 < 40, so 20 goes to the left of 40.
3. 60 > 40, so 60 goes to the right of 40.
4. 10 < 40 and 10 < 20, so 10 goes to the left of 20.
5. 30 < 40 and 30 > 20, so 30 goes to the right of 20.

![bst2](images/bst2.png)

**Traversals:**

- Inorder (Left – Root – Right): 10 20 30 40 60
- Preorder (Root – Left – Right): 40 20 10 30 60
- Postorder (Left – Right – Root): 10 30 20 60 40
- Note: Inorder of a BST always gives values in sorted (increasing) order.

### Q6. Explain Breadth First Search (BFS) and Depth First Search (DFS) with an example. [6 Marks]

**Answer:**

- BFS and DFS are methods to visit all vertices of a graph.

![graph1](images/graph1.png)

**1. BFS (Breadth First Search):**

- First visit the starting vertex, then all its neighbours, then their neighbours (level by level).
- BFS uses a Queue.

**BFS from A:**

| Step | Visit | Queue |
|---|---|---|
| 1 | A | B, C |
| 2 | B | C, D |
| 3 | C | D |
| 4 | D | E |
| 5 | E | Empty |

- BFS order: A B C D E

**2. DFS (Depth First Search):**

- Go deep from the starting vertex as far as possible. When there is no new vertex, come back (backtrack).
- DFS uses a Stack.

**DFS from A:**

- A → B → D → C (no new vertex, go back to D) → E
- DFS order: A B D C E

### Q7. Differentiate between BFS and DFS. [3 Marks]

**Answer:**

| BFS | DFS |
|---|---|
| Breadth First Search. | Depth First Search. |
| Visits level by level. | Goes deep first, then comes back. |
| Uses a Queue. | Uses a Stack. |
| Finds the shortest path (fewest edges). | Does not always find the shortest path. |
| Example order for the graph: A B C D E. | Example order for the graph: A B D C E. |

### Q8. What is a graph? Explain adjacency list representation of a graph with an example. [6 Marks]

**Answer:**

**Graph:**

- A graph is a collection of vertices (nodes) and edges (lines joining the vertices).

**Adjacency List:**

- For every vertex, we make a linked list of all vertices joined to it.
- It saves memory when the graph has fewer edges.

**Example Graph:**

![graph1](images/graph1.png)

**Adjacency List:**

![adjlist](images/adjlist.png)

| Vertex | Adjacent Vertices |
|---|---|
| A | B, C |
| B | A, D |
| C | A, D |
| D | B, C, E |
| E | D |

---

## Unit 4: Hashing and File Structures

### Q1. What is hashing? Explain hash table and hash function with an example. [3 Marks]

**Answer:**

**Hashing:**

- Hashing is a method to store and find data quickly using a key.

**Hash Table:**

- A hash table is a table (array) where data is stored at an index.

**Hash Function:**

- A hash function converts a key into an index of the hash table.
- Common hash function: h(key) = key % table size.

**Example: Table size = 10, keys = 23, 45, 12, 37**

| Key | h(key) = key % 10 | Index |
|---|---|---|
| 23 | 23 % 10 | 3 |
| 45 | 45 % 10 | 5 |
| 12 | 12 % 10 | 2 |
| 37 | 37 % 10 | 7 |

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| Value |   |   | 12 | 23 |   | 45 |   | 37 |   |   |

### Q2. What is a collision in hashing? Explain collision resolution techniques with examples. [6 Marks]

**Answer:**

**Collision:**

- When two keys get the same index from the hash function, it is called a collision.
- Example: h(25) = 25 % 10 = 5 and h(35) = 35 % 10 = 5. Both want index 5.

**Collision Resolution Techniques:**

**1. Linear Probing:**

- If the index is full, check the next index (index + 1, index + 2, ...) until an empty place is found.
- Example: Insert 25, 35, 45, 12 in a table of size 10.

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| Value |   |   | 12 |   |   | 25 | 35 | 45 |   |   |

- 25 goes to 5. 35 → 5 is full, so 6. 45 → 5 and 6 are full, so 7. 12 goes to 2.

**2. Quadratic Probing:**

- If the index is full, check index + 1², index + 2², index + 3², ... (that is +1, +4, +9, ...).

**3. Double Hashing:**

- A second hash function is used to find the next place.
- New index = (h1(key) + i × h2(key)) % table size.

**4. Chaining:**

- Each index of the table has a linked list. All keys with the same index are stored in that list.

![chain](images/chain.png)

### Q3. Define field, record and file with a suitable example. [3 Marks]

**Answer:**

1. Field: A single piece of data. Example: Roll No, Name, Marks.
2. Record: A group of related fields. Example: (101, Amit, 85) is one student record.
3. File: A collection of related records. Example: Student file with all student records.

| Roll No | Name | Marks |
|---|---|---|
| 101 | Amit | 85 |
| 102 | Neha | 90 |
| 103 | Ravi | 78 |

- Here, each column is a field, each row is a record, and the full table is a file.

### Q4. What is file organization? Explain sequential, indexed and relative (random) file organization. [6 Marks]

**Answer:**

**File Organization:**

- File organization means the way records are arranged and stored in a file.

**1. Sequential File Organization:**

- Records are stored one after another, usually in order of a key (like roll number).
- To find a record, we read from the start one by one.

![seqfile](images/seqfile.png)

- Use: Salary slips, mark sheets (when all records are used).

**2. Indexed File Organization:**

- An index table is made with key and address of each record.
- First we search the key in the index, then go directly to that record.

![indexfile](images/indexfile.png)

- Use: Library system, student database.

**3. Relative (Random / Direct) File Organization:**

- Each record is stored at a position calculated from its key (using a formula or hash function).
- We can go directly to any record without reading other records.
- Use: Bank account search, railway reservation.

### Q5. What is multi-key file organization? What are file access methods? [3 Marks]

**Answer:**

**Multi-key File Organization:**

- A file can be searched using more than one key.
- Example: A student file can be searched by Roll No and also by Name.
- For this, more than one index is made.

**File Access Methods:**

1. Sequential access: Records are read one by one from the start.
2. Direct (random) access: We go directly to any record using its address or key.
3. Indexed access: First check the index, then go to the record.

---

## Unit 5: Sorting and Searching Techniques

### Q1. Explain insertion sort with an example. Sort 25, 12, 40, 5, 18 and show each pass. [6 Marks]

**Answer:**

**Insertion Sort:**

- The list is divided into two parts: sorted part and unsorted part.
- Take one element from the unsorted part and insert it at its correct place in the sorted part.
- It works like arranging playing cards in hand.

**Example: 25, 12, 40, 5, 18**

| Pass | Element picked | List after pass |
|---|---|---|
| Start | - | 25, 12, 40, 5, 18 |
| 1 | 12 | 12, 25, 40, 5, 18 |
| 2 | 40 | 12, 25, 40, 5, 18 |
| 3 | 5 | 5, 12, 25, 40, 18 |
| 4 | 18 | 5, 12, 18, 25, 40 |

- Sorted list: 5, 12, 18, 25, 40

### Q2. Write a C++ program to sort an array using insertion sort. [6 Marks]

**Answer:**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[50], n, i, j, key;

    cout << "Enter number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (i = 0; i < n; i++)
        cin >> a[i];

    for (i = 1; i < n; i++) {
        key = a[i];
        j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];   // shift bigger element right
            j--;
        }
        a[j + 1] = key;        // put key at correct place
    }

    cout << "Sorted array: ";
    for (i = 0; i < n; i++)
        cout << a[i] << " ";
    return 0;
}
```

**Output:**

```text
Enter number of elements: 5
Enter elements: 25 12 40 5 18
Sorted array: 5 12 18 25 40
```

### Q3. Explain selection sort with an example. Sort 30, 10, 50, 20, 40 and show each pass. [6 Marks]

**Answer:**

**Selection Sort:**

- Find the smallest element in the list.
- Swap it with the first element.
- Then find the smallest in the remaining list and swap it with the second element, and so on.

**Example: 30, 10, 50, 20, 40**

| Pass | Smallest | Swap | List after pass |
|---|---|---|---|
| Start | - | - | 30, 10, 50, 20, 40 |
| 1 | 10 | 10 ↔ 30 | 10, 30, 50, 20, 40 |
| 2 | 20 | 20 ↔ 30 | 10, 20, 50, 30, 40 |
| 3 | 30 | 30 ↔ 50 | 10, 20, 30, 50, 40 |
| 4 | 40 | 40 ↔ 50 | 10, 20, 30, 40, 50 |

- Sorted list: 10, 20, 30, 40, 50

### Q4. Write a C++ program to sort an array using selection sort. [6 Marks]

**Answer:**

```cpp
#include <iostream>
using namespace std;

int main() {
    int a[50], n, i, j, min, temp;

    cout << "Enter number of elements: ";
    cin >> n;
    cout << "Enter elements: ";
    for (i = 0; i < n; i++)
        cin >> a[i];

    for (i = 0; i < n - 1; i++) {
        min = i;
        for (j = i + 1; j < n; j++) {
            if (a[j] < a[min])
                min = j;           // index of smallest element
        }
        temp = a[i];               // swap
        a[i] = a[min];
        a[min] = temp;
    }

    cout << "Sorted array: ";
    for (i = 0; i < n; i++)
        cout << a[i] << " ";
    return 0;
}
```

**Output:**

```text
Enter number of elements: 5
Enter elements: 30 10 50 20 40
Sorted array: 10 20 30 40 50
```

### Q5. Explain merge sort with an example. [6 Marks]

**Answer:**

**Merge Sort:**

- Merge sort uses the Divide and Conquer method.

1. Divide: Break the list into two halves again and again until each part has one element.
2. Conquer: Sort the small parts.
3. Merge: Join (merge) the sorted parts to make one sorted list.

**Example: 38, 27, 43, 3, 9, 82**

![merge](images/merge.png)

- Sorted list: 3, 9, 27, 38, 43, 82

### Q6. Explain quick sort with an example. [6 Marks]

**Answer:**

**Quick Sort:**

- Quick sort also uses the Divide and Conquer method.

1. Choose one element as pivot (here, the first element).
2. Put all elements smaller than the pivot on its left side.
3. Put all elements greater than the pivot on its right side.
4. Now the pivot is at its correct place.
5. Repeat the same steps for the left part and the right part.

**Example: 30, 10, 50, 20, 40**

| Step | Pivot | Left part (smaller) | Right part (greater) | Result |
|---|---|---|---|---|
| 1 | 30 | 10, 20 | 50, 40 | [10, 20] 30 [50, 40] |
| 2 | 10 | - | 20 | 10, 20 |
| 3 | 50 | 40 | - | 40, 50 |

- Sorted list: 10, 20, 30, 40, 50

### Q7. Explain radix sort with an example. [3 Marks]

**Answer:**

- Radix sort sorts numbers digit by digit.
- First sort by the ones digit, then by the tens digit, then by the hundreds digit, and so on.

**Example: 23, 45, 12, 31, 54**

| Pass | Sorted by | List after pass |
|---|---|---|
| 1 | Ones digit (3, 5, 2, 1, 4) | 31, 12, 23, 54, 45 |
| 2 | Tens digit (3, 1, 2, 5, 4) | 12, 23, 31, 45, 54 |

- Sorted list: 12, 23, 31, 45, 54

### Q8. Differentiate between linear search and binary search. [3 Marks]

**Answer:**

| Linear Search | Binary Search |
|---|---|
| Checks elements one by one. | Checks the middle element and cuts the list in half. |
| List can be sorted or unsorted. | List must be sorted. |
| Slow for big lists. | Fast for big lists. |
| Time complexity: O(n). | Time complexity: O(log n). |

---

## MCQ Practice (All Units)

### Unit 1

**1. Which of the following is a primitive data type?**

- (A) Array
- (B) int
- (C) Linked list
- (D) Tree

**Ans: (B) int**

**2. Which of the following is a non-linear data structure?**

- (A) Stack
- (B) Queue
- (C) Tree
- (D) Array

**Ans: (C) Tree**

**3. Binary search works only on a \_\_\_\_\_\_\_\_ list.**

- (A) sorted
- (B) unsorted
- (C) empty
- (D) linked

**Ans: (A) sorted**

**4. A function that calls itself is called:**

- (A) Looping
- (B) Recursion
- (C) Hashing
- (D) Sorting

**Ans: (B) Recursion**

**5. Which of the following is a linear data structure?**

- (A) Array
- (B) Tree
- (C) Graph
- (D) Binary Search Tree

**Ans: (A) Array**

**6. The index of the first element of an array in C++ is:**

- (A) 1
- (B) 2
- (C) −1
- (D) 0

**Ans: (D) 0**

**7. A variable that stores the address of another variable is called:**

- (A) Pointer
- (B) Array
- (C) Structure
- (D) String

**Ans: (A) Pointer**

**8. Total number of moves in Tower of Hanoi for 3 disks is:**

- (A) 3
- (B) 5
- (C) 9
- (D) 7

**Ans: (D) 7**

**9. Joining two strings into one is called:**

- (A) Comparison
- (B) Concatenation
- (C) Substring
- (D) Length

**Ans: (B) Concatenation**

**10. Time complexity of binary search is:**

- (A) O(n)
- (B) O(n²)
- (C) O(log n)
- (D) O(1)

**Ans: (C) O(log n)**

**11. A structure (record) can store:**

- (A) Only integers
- (B) Only characters
- (C) Only same type data
- (D) Data of different types

**Ans: (D) Data of different types**

**12. Which of the following is a non-primitive data type?**

- (A) char
- (B) float
- (C) int
- (D) Array

**Ans: (D) Array**

### Unit 2

**13. Stack follows which principle?**

- (A) FIFO
- (B) LIFO
- (C) Random
- (D) Sorted

**Ans: (B) LIFO**

**14. Queue follows which principle?**

- (A) LIFO
- (B) FILO
- (C) FIFO
- (D) Random

**Ans: (C) FIFO**

**15. Inserting an element into a stack is called:**

- (A) POP
- (B) PUSH
- (C) Delete
- (D) Traverse

**Ans: (B) PUSH**

**16. In a singly linked list, each node has:**

- (A) Only data
- (B) Data and next address
- (C) Only address
- (D) Data and previous address

**Ans: (B) Data and next address**

**17. In a doubly linked list, each node has:**

- (A) Data only
- (B) Data and next
- (C) Prev, data and next
- (D) Prev only

**Ans: (C) Prev, data and next**

**18. Removing an element from a stack is called:**

- (A) POP
- (B) PUSH
- (C) Insert
- (D) Enqueue

**Ans: (A) POP**

**19. Stack Overflow happens when:**

- (A) Stack is empty
- (B) We POP an element
- (C) Stack is full and we PUSH
- (D) top = −1

**Ans: (C) Stack is full and we PUSH**

**20. Which data structure is used to convert infix to postfix?**

- (A) Queue
- (B) Tree
- (C) Graph
- (D) Stack

**Ans: (D) Stack**

**21. Postfix form of A + B is:**

- (A) + A B
- (B) A + B
- (C) A B +
- (D) B A +

**Ans: (C) A B +**

**22. In a queue, deletion is done from:**

- (A) Front
- (B) Rear
- (C) Middle
- (D) Top

**Ans: (A) Front**

**23. The last node of a singly linked list points to:**

- (A) head
- (B) First node
- (C) Itself
- (D) NULL

**Ans: (D) NULL**

**24. Which data structure follows the FIFO principle?**

- (A) Stack
- (B) Queue
- (C) Tree
- (D) Graph

**Ans: (B) Queue**

### Unit 3

**25. In a BST, values smaller than the root go to the:**

- (A) Left subtree
- (B) Right subtree
- (C) Root
- (D) Leaf

**Ans: (A) Left subtree**

**26. Left – Root – Right is which traversal?**

- (A) Preorder
- (B) Postorder
- (C) Inorder
- (D) Level order

**Ans: (C) Inorder**

**27. Root – Left – Right is which traversal?**

- (A) Inorder
- (B) Preorder
- (C) Postorder
- (D) Level order

**Ans: (B) Preorder**

**28. Which data structure is used in BFS?**

- (A) Stack
- (B) Queue
- (C) Tree
- (D) Array

**Ans: (B) Queue**

**29. The first (top) node of a tree is called:**

- (A) Leaf
- (B) Root
- (C) Child
- (D) Edge

**Ans: (B) Root**

**30. A node which has no child is called:**

- (A) Leaf node
- (B) Root node
- (C) Parent node
- (D) Middle node

**Ans: (A) Leaf node**

**31. In a binary tree, each node can have at most:**

- (A) 1 child
- (B) 3 children
- (C) 2 children
- (D) Any number of children

**Ans: (C) 2 children**

**32. Left – Right – Root is which traversal?**

- (A) Inorder
- (B) Preorder
- (C) Postorder
- (D) Level order

**Ans: (C) Postorder**

**33. Inorder traversal of a BST gives values in:**

- (A) Random order
- (B) Reverse order
- (C) Level order
- (D) Sorted order

**Ans: (D) Sorted order**

**34. A line joining two vertices of a graph is called:**

- (A) Node
- (B) Edge
- (C) Path
- (D) Degree

**Ans: (B) Edge**

**35. Number of edges connected to a vertex is called its:**

- (A) Degree
- (B) Path
- (C) Cycle
- (D) Level

**Ans: (A) Degree**

**36. Which data structure is used in DFS?**

- (A) Queue
- (B) Stack
- (C) Array
- (D) Hash table

**Ans: (B) Stack**

### Unit 4

**37. Converting a key into a table index using a function is called:**

- (A) Sorting
- (B) Hashing
- (C) Searching
- (D) Merging

**Ans: (B) Hashing**

**38. When two keys get the same hash index, it is called:**

- (A) Overflow
- (B) Underflow
- (C) Collision
- (D) Traversal

**Ans: (C) Collision**

**39. Which is a collision resolution technique?**

- (A) Binary search
- (B) Linear probing
- (C) Inorder
- (D) Merge sort

**Ans: (B) Linear probing**

**40. A collection of related fields is called a:**

- (A) File
- (B) Record
- (C) Index
- (D) Key

**Ans: (B) Record**

**41. Which is a common hash function?**

- (A) key × 2
- (B) key + 1
- (C) key % table size
- (D) key − 1

**Ans: (C) key % table size**

**42. In chaining, keys with the same index are stored in a:**

- (A) Stack
- (B) Queue
- (C) Tree
- (D) Linked list

**Ans: (D) Linked list**

**43. A single piece of data like Roll No is called a:**

- (A) File
- (B) Record
- (C) Field
- (D) Index

**Ans: (C) Field**

**44. In which file organization are records stored one after another?**

- (A) Sequential
- (B) Indexed
- (C) Relative
- (D) Random

**Ans: (A) Sequential**

### Unit 5

**45. Which sorting uses the divide and conquer method?**

- (A) Insertion sort
- (B) Selection sort
- (C) Merge sort
- (D) Radix sort

**Ans: (C) Merge sort**

**46. Which sorting sorts numbers digit by digit?**

- (A) Radix sort
- (B) Quick sort
- (C) Selection sort
- (D) Merge sort

**Ans: (A) Radix sort**

**47. Linear search checks the elements:**

- (A) Only the middle
- (B) One by one from the start
- (C) Only the last
- (D) Randomly

**Ans: (B) One by one from the start**

**48. Which sorting finds the smallest element and swaps it to the front?**

- (A) Insertion sort
- (B) Selection sort
- (C) Merge sort
- (D) Radix sort

**Ans: (B) Selection sort**

**49. Which sorting works like arranging playing cards in hand?**

- (A) Merge sort
- (B) Radix sort
- (C) Quick sort
- (D) Insertion sort

**Ans: (D) Insertion sort**

**50. In quick sort, the element used to divide the list is called:**

- (A) Key
- (B) Index
- (C) Pivot
- (D) Root

**Ans: (C) Pivot**
