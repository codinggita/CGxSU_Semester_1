# DBMS Remidial MCQs (100 Questions)

### 1. Which lock must a transaction hold to modify a data item?

- a) No lock
- b) Shared lock
- c) Foreign lock
- d) Exclusive lock

### 2. Which SQL clause is used to filter rows based on a condition?

- a) SELECT
- b) WHERE
- c) GROUP BY
- d) ORDER BY

### 3. In Two-Phase Locking (2PL), the first phase is called the:

- a) Shrinking phase
- b) Growing phase
- c) Commit phase
- d) Validation phase

### 4. Which statement is used to create a view?

- a) NEW VIEW
- b) MAKE VIEW
- c) ADD VIEW
- d) CREATE VIEW

### 5. In the functional dependency X → Y, X is called the:

- a) Determinant
- b) Dependent
- c) Closure
- d) Domain

### 6. In an ER diagram, an entity is represented by a:

- a) Rectangle
- b) Diamond
- c) Line
- d) Oval

### 7. Which step of query processing selects the cheapest execution plan?

- a) Parsing
- b) Query optimization
- c) Result display
- d) Compilation

### 8. Which command undoes the changes made in the current transaction?

- a) GRANT
- b) COMMIT
- c) ROLLBACK
- d) SELECT

### 9. The number of tuples (rows) in a relation is called its:

- a) Schema
- b) Degree
- c) Domain
- d) Cardinality

### 10. A one-to-many relationship means:

- a) Many entities are related to many entities only
- b) One entity has no relationship
- c) One entity is related to many entities
- d) Every entity relates to exactly one entity

### 11. A multivalued attribute is commonly represented in a relational database using:

- a) A separate table
- b) A SQL comment
- c) A database user
- d) A table name

### 12. In an ER diagram, a relationship is represented by a:

- a) Rectangle
- b) Diamond
- c) Dashed line
- d) Double oval

### 13. For the UNION operator to work, both queries must have:

- a) The same number of rows
- b) The same table name
- c) The same number of columns with compatible data types
- d) The same WHERE clause

### 14. What does ORDER BY salary DESC do?

- a) Removes duplicate salaries
- b) Sorts rows from the lowest to the highest salary
- c) Sorts rows from the highest to the lowest salary
- d) Groups rows by salary

### 15. Which SQL operator is commonly used to search for a pattern in a string?

- a) IS NULL
- b) BETWEEN
- c) IN
- d) LIKE

### 16. A transitive dependency exists when:

- a) An attribute depends on only part of a composite key
- b) A non-key attribute depends on another non-key attribute
- c) Two attributes always have the same value
- d) A table has no primary key

### 17. Consider tables Student and Department. Which JOIN returns every student, even if the student has no matching department?

- a) CROSS JOIN
- b) LEFT JOIN
- c) INNER JOIN
- d) SELF JOIN

### 18. What does DBMS stand for?

- a) Database Management System
- b) Data Backup Management System
- c) Digital Base Management Software
- d) Data Binding Management System

### 19. The REVOKE command belongs to:

- a) TCL
- b) DDL
- c) DML
- d) DCL

### 20. Which ACID property guarantees that committed data survives a system crash?

- a) Atomicity
- b) Durability
- c) Isolation
- d) Consistency

### 21. What does SELECT COUNT(*) FROM Employee; return?

- a) The total number of rows in the table
- b) The number of columns in the table
- c) The sum of all salaries
- d) Only the first row

### 22. Which SQL set operator combines results and removes duplicate rows by default?

- a) JOIN
- b) INTERSECT ALL
- c) UNION
- d) ORDER BY

### 23. For R(A, B, C, D) with FDs A → B and B → C, what is the attribute closure A⁺?

- a) {A, B}
- b) {A, B, C}
- c) {A, C, D}
- d) {A, B, C, D}

### 24. Which JOIN returns all rows from both tables, with NULLs where no match exists?

- a) CROSS JOIN
- b) INNER JOIN
- c) FULL OUTER JOIN
- d) SELF JOIN

### 25. Which of the following is a DDL command?

- a) INSERT
- b) UPDATE
- c) CREATE
- d) SELECT

### 26. The entity integrity rule states that:

- a) Two tables cannot share a column name
- b) A foreign key value cannot be NULL
- c) Every table must have a view
- d) A primary key value cannot be NULL

### 27. A relation is in BCNF when:

- a) It has no partial dependency only
- b) Every attribute is atomic
- c) Every determinant is a candidate key
- d) It has no primary key

### 28. Horizontal partitioning divides a table by:

- a) Indexes
- b) Columns
- c) Rows
- d) Views

### 29. A composite attribute such as Address (street, city, pin) is converted into a table by:

- a) Using its component attributes as separate columns
- b) Ignoring the attribute
- c) Creating a separate database for it
- d) Converting it into a view

### 30. Consider the query: SELECT department_id, COUNT(*) FROM Employee GROUP BY department_id HAVING COUNT(*) > 3; What does it return?

- a) All employees individually
- b) Departments having more than 3 employees
- c) Departments having fewer than 3 employees
- d) Departments with exactly 3 employees

### 31. Which anomaly occurs when deleting one row accidentally removes other useful information?

- a) Deletion anomaly
- b) Insertion anomaly
- c) Update anomaly
- d) Join anomaly

### 32. A subquery is:

- a) A type of join
- b) A stored copy of a table
- c) A query nested inside another query
- d) A type of index

### 33. A situation in which two transactions each wait for a lock held by the other is called a:

- a) Phantom read
- b) Rollback
- c) Commit
- d) Deadlock

### 34. A subquery that depends on a column of the outer query is called a:

- a) Correlated subquery
- b) Scalar subquery
- c) Independent subquery
- d) Nested view

### 35. In a three-tier architecture, the middle tier is the:

- a) Client
- b) Database server
- c) Application server
- d) Web browser

### 36. Which JOIN returns only rows that have matching values in both tables?

- a) LEFT JOIN
- b) INNER JOIN
- c) CROSS JOIN
- d) RIGHT JOIN

### 37. A relation is in First Normal Form (1NF) when:

- a) Every determinant is a candidate key
- b) It has no partial dependency
- c) It has no transitive dependency
- d) All attributes hold atomic values

### 38. Which keyword is used in a JOIN to specify the condition relating the two tables?

- a) ON
- b) LIMIT
- c) DISTINCT
- d) GROUP BY

### 39. Which lock allows several transactions to read the same data but not modify it?

- a) Exclusive lock
- b) Shared lock
- c) Foreign lock
- d) Primary lock

### 40. In the logical order of executing a SQL query, which clause is processed first?

- a) ORDER BY
- b) SELECT
- c) FROM
- d) HAVING

### 41. A partial dependency occurs when:

- a) Two tables share the same column
- b) A non-key attribute depends on another non-key attribute
- c) A non-key attribute depends on only a part of a composite primary key
- d) A relation has no candidate key

### 42. An attribute whose value can be calculated from another attribute, such as Age from Date of Birth, is a:

- a) Derived attribute
- b) Composite attribute
- c) Multivalued attribute
- d) Key attribute

### 43. Which ACID property ensures that concurrent transactions do not interfere with each other?

- a) Durability
- b) Isolation
- c) Atomicity
- d) Consistency

### 44. A set of one or more attributes that can uniquely identify a tuple is called a:

- a) Alternate key
- b) Foreign key
- c) Super key
- d) Domain

### 45. A query execution plan is:

- a) A backup of the database
- b) The strategy chosen by the DBMS to execute a query
- c) A table design diagram
- d) A type of index

### 46. In an ER diagram, an attribute is represented by a:

- a) Triangle
- b) Oval
- c) Rectangle
- d) Diamond

### 47. Which operator checks whether a subquery returns at least one row?

- a) DISTINCT
- b) LIKE
- c) BETWEEN
- d) EXISTS

### 48. Which of the following is an example of a many-to-many relationship?

- a) A citizen and their national ID
- b) A person and their passport
- c) A country and its capital
- d) Students and Courses

### 49. A weak entity is represented by a:

- a) Single oval
- b) Double rectangle
- c) Single diamond
- d) Dashed oval

### 50. In a LEFT JOIN, the right-table columns are shown as NULL when:

- a) The left table has duplicate rows
- b) Both tables are empty
- c) No matching row exists in the right table
- d) A primary key is used

### 51. Sharding is best described as:

- a) Compressing tables
- b) Adding more CPU and RAM to one server
- c) Horizontal partitioning of data across multiple servers
- d) Taking backups

### 52. Which symbol is used for a multivalued attribute in an ER diagram?

- a) Diamond
- b) Dashed oval
- c) Single oval
- d) Double oval

### 53. Consider the query: SELECT name FROM Employee WHERE salary > (SELECT AVG(salary) FROM Employee); What does it return?

- a) Employees with the minimum salary
- b) All employees in alphabetical order
- c) Employees earning below the average salary
- d) Employees earning above the average salary

### 54. A foreign key is used to:

- a) Delete a database
- b) Create a relationship between tables
- c) Rename a column
- d) Uniquely identify every database

### 55. A decomposition is lossless when:

- a) The original relation can be recovered by joining the decomposed relations
- b) Some tuples are lost after decomposition
- c) The number of tables is reduced
- d) NULL values are added to every table

### 56. Splitting a large table into smaller parts based on ranges of a column, such as date, is called:

- a) Normalization
- b) Range partitioning
- c) Denormalization
- d) Indexing

### 57. When a weak entity is converted into a table, its primary key is formed by:

- a) Its partial key combined with the owner entity's primary key
- b) Only its partial key
- c) Only the owner entity's primary key
- d) A newly created database

### 58. Which clause is used to sort the query result?

- a) HAVING
- b) ORDER BY
- c) FROM
- d) WHERE

### 59. A shard key is used to:

- a) Decide which shard stores a particular row
- b) Encrypt the data
- c) Create an index
- d) Join two tables

### 60. Adding more servers to share the load is called:

- a) Normalization
- b) Vertical scaling
- c) Horizontal scaling
- d) Denormalization

### 61. Which function removes leading and trailing spaces from a string?

- a) TRIM()
- b) LENGTH()
- c) UPPER()
- d) COUNT()

### 62. Which function converts a string to uppercase?

- a) TRIM()
- b) LOWER()
- c) UPPER()
- d) LENGTH()

### 63. Given a relation R(A, B, C) with FDs A → B and B → C, which FD can be derived?

- a) C → A
- b) A → C
- c) B → A
- d) C → B

### 64. In a bank transfer, either both the debit and the credit happen or neither happens. Which ACID property ensures this?

- a) Durability
- b) Consistency
- c) Isolation
- d) Atomicity

### 65. In a database cluster, when one server fails and another takes over automatically, the process is called:

- a) Failover
- b) Sharding
- c) Normalization
- d) Indexing

### 66. What is the main purpose of creating an index on a table?

- a) To keep a backup of data
- b) To speed up data retrieval
- c) To encrypt the data
- d) To delete duplicate rows

### 67. An attribute made of smaller sub-parts, such as Name (First name, Last name), is a:

- a) Composite attribute
- b) Derived attribute
- c) Key attribute
- d) Single-valued attribute

### 68. In a table, a row is also called a:

- a) Tuple
- b) Schema
- c) Attribute
- d) Domain

### 69. The process of organizing data to reduce redundancy is called:

- a) Indexing
- b) Normalization
- c) Partitioning
- d) Sharding

### 70. Which of the following is a DML command?

- a) ALTER
- b) DROP
- c) CREATE
- d) UPDATE

### 71. An index that determines the physical order in which rows are stored is called a:

- a) Composite index
- b) Non-clustered index
- c) Clustered index
- d) Foreign index

### 72. Which of the following is a TCL (Transaction Control Language) command?

- a) CREATE
- b) GRANT
- c) COMMIT
- d) INSERT

### 73. What is a view in SQL?

- a) A backup file
- b) A physical copy of a table
- c) A type of index
- d) A virtual table based on a SELECT query

### 74. The attribute closure A⁺ is the set of:

- a) All tables containing A
- b) All candidate keys of the relation
- c) All attributes functionally determined by A
- d) All rows containing A

### 75. Which is the first step in query processing?

- a) Displaying the result
- b) Execution
- c) Optimization
- d) Parsing and translation

### 76. The lost update problem occurs when:

- a) A transaction is rolled back
- b) Two transactions update the same data and one update is overwritten
- c) A table is dropped
- d) An index is created

### 77. A transaction that has completed successfully and whose changes are saved is in which state?

- a) Active
- b) Committed
- c) Failed
- d) Aborted

### 78. The main purpose of database clustering is:

- a) Encrypting data
- b) Reducing the number of columns
- c) Removing indexes
- d) High availability and scalability

### 79. A key made of two or more attributes is called a:

- a) Surrogate key
- b) Foreign key
- c) Alternate key
- d) Composite key

### 80. Which ACID property ensures that a transaction takes the database from one valid state to another?

- a) Isolation
- b) Atomicity
- c) Consistency
- d) Durability

### 81. When converting a one-to-many relationship into tables, the foreign key is generally placed on the:

- a) Many side
- b) One side
- c) Neither side
- d) Both sides in every case

### 82. In vertical partitioning, a table is divided by:

- a) Users
- b) Rows
- c) Keys
- d) Columns

### 83. Table A has 4 rows and table B has 5 rows. How many rows does A CROSS JOIN B return?

- a) 4
- b) 9
- c) 5
- d) 20

### 84. Which data structure is most commonly used to implement database indexes?

- a) B-tree
- b) Stack
- c) Queue
- d) Linked list

### 85. In a two-tier architecture, the client generally communicates directly with the:

- a) Database server
- b) Operating system kernel
- c) Email server
- d) Printer

### 86. The number of entity sets participating in a relationship is called its:

- a) Schema
- b) Cardinality
- c) Domain
- d) Degree

### 87. Which set operator returns rows from the first query that are not present in the second query?

- a) UNION
- b) INTERSECT
- c) EXCEPT
- d) UNION ALL

### 88. Transaction T1 reads data written by T2 before T2 commits, and T2 later rolls back. This problem is called a:

- a) Deadlock
- b) Lost update
- c) Phantom read
- d) Dirty read

### 89. Which keyword removes duplicate rows from a query result?

- a) LIMIT
- b) UNIQUE
- c) REMOVE
- d) DISTINCT

### 90. A key attribute in an ER diagram is usually shown by:

- a) A double rectangle
- b) A dashed oval
- c) An underlined attribute name
- d) A double diamond

### 91. Upgrading a single server with more CPU and RAM is called:

- a) Vertical scaling
- b) Horizontal scaling
- c) Sharding
- d) Replication

### 92. Which statement about database indexes is correct?

- a) They speed up SELECT queries but may slow down INSERT and UPDATE
- b) They slow down SELECT queries but speed up INSERT
- c) They always reduce the storage space used
- d) A table can have only one index

### 93. A self join is a join in which:

- a) A table is deleted
- b) Two databases are joined
- c) Only unmatched rows are returned
- d) A table is joined with itself

### 94. A relation is in Third Normal Form (3NF) when it is in 2NF and has no:

- a) Transitive dependency
- b) Partial dependency
- c) Primary key
- d) Foreign key

### 95. When converting a strong entity into a relational table, its attributes generally become:

- a) Separate databases
- b) Rows
- c) Indexes only
- d) Columns

### 96. A many-to-many relationship is commonly converted into:

- a) A separate junction table
- b) A single column
- c) A database view only
- d) A primary key without a table

### 97. Which command makes the changes of a transaction permanent?

- a) ROLLBACK
- b) COMMIT
- c) SAVEPOINT
- d) SET

### 98. A relation is in Second Normal Form (2NF) when it is in 1NF and has no:

- a) Partial dependency
- b) Transitive dependency
- c) Composite attribute
- d) Candidate key

### 99. A primary key is used to:

- a) Allow duplicate values
- b) Store multiple tables in one column
- c) Uniquely identify each row
- d) Sort data automatically

### 100. Which command is used to modify the structure of an existing table?

- a) UPDATE
- b) ALTER
- c) SELECT
- d) INSERT

## Answer Key

<details>
<summary>Show answers</summary>

| Q | Ans | Q | Ans | Q | Ans | Q | Ans |
|---|---|---|---|---|---|---|---|
| 1 | d | 26 | d | 51 | c | 76 | b |
| 2 | b | 27 | c | 52 | d | 77 | b |
| 3 | b | 28 | c | 53 | d | 78 | d |
| 4 | d | 29 | a | 54 | b | 79 | d |
| 5 | a | 30 | b | 55 | a | 80 | c |
| 6 | a | 31 | a | 56 | b | 81 | a |
| 7 | b | 32 | c | 57 | a | 82 | d |
| 8 | c | 33 | d | 58 | b | 83 | d |
| 9 | d | 34 | a | 59 | a | 84 | a |
| 10 | c | 35 | c | 60 | c | 85 | a |
| 11 | a | 36 | b | 61 | a | 86 | d |
| 12 | b | 37 | d | 62 | c | 87 | c |
| 13 | c | 38 | a | 63 | b | 88 | d |
| 14 | c | 39 | b | 64 | d | 89 | d |
| 15 | d | 40 | c | 65 | a | 90 | c |
| 16 | b | 41 | c | 66 | b | 91 | a |
| 17 | b | 42 | a | 67 | a | 92 | a |
| 18 | a | 43 | b | 68 | a | 93 | d |
| 19 | d | 44 | c | 69 | b | 94 | a |
| 20 | b | 45 | b | 70 | d | 95 | d |
| 21 | a | 46 | b | 71 | c | 96 | a |
| 22 | c | 47 | d | 72 | c | 97 | b |
| 23 | b | 48 | d | 73 | d | 98 | a |
| 24 | c | 49 | b | 74 | c | 99 | c |
| 25 | c | 50 | c | 75 | d | 100 | b |

</details>
