# DBMS Question Bank

## Syllabus Topics

| # | Unit | Topics |
|---|------|--------|
| 1 | Introduction to DBMS & Architecture | Introduction to DBMS, Client–Server Architecture |
| 2 | ER Model | ER Model, ER to Tables |
| 3 | Relational Model & Keys | Relational Model & Database Design |
| 4 | SQL | SQL Intro, SQL Categories, Clauses, String Functions & CASE, Joins, Set Operations, Subqueries, Views |
| 5 | Normalization | Functional Dependency, Armstrong's Axioms, Anomalies, 1NF–BCNF, Denormalization |
| 6 | Transactions, ACID & Recovery | ACID Properties, Atomicity & Durability (Recovery), ACID Practical |
| 7 | Indexing & Query Processing | Indexing, Query Processing |
| 8 | Concurrency Control | Concurrency Control, Lock-Based Concurrency |
| 9 | Clustering, Partitioning, Sharding & Scaling | Clustering, Partitioning & Sharding, Database Scaling Patterns |
| 10 | PostgreSQL | Introduction, Installation, Basics, Constraints, SQL vs PostgreSQL, Date & Time, CTE, Stored Procedures & Functions, Window Functions, PostgreSQL with Node.js |
| 11 | Microservices | Monolith vs Microservices, Microservice Setup, Microservices Implementation, First Microservice, RabbitMQ, Zomato Project |

---

# 3-Mark Questions

## 1. Introduction to DBMS & Architecture

1. Differentiate between data and information with one example each.
2. What is a DBMS? List any four functions of a DBMS.
3. List any three problems of the traditional file system that are solved by a DBMS.
4. Explain data independence. Why is it an important characteristic of a DBMS?
5. Give three differences between a file system and a DBMS.
6. State any three advantages and three disadvantages of using a DBMS.
7. Explain 1-tier architecture with a suitable example.
8. Explain 2-tier (client–server) architecture with a neat diagram.
9. Why is 3-tier architecture preferred for web applications? Give an example.

## 2. ER Model & ER to Tables

10. What is the ER model? Why is it needed in database design?
11. Differentiate between a strong entity and a weak entity with one example each. How is a weak entity identified?
12. Explain key, composite, multivalued and derived attributes with ER notations.
13. Differentiate between a relationship type and a relationship set.
14. Explain the degree of a relationship set (unary, binary, ternary) with examples.
15. Explain the four mapping cardinalities (1:1, 1:N, N:1, M:N) with one real-world example each.
16. Differentiate between total participation and partial participation with an example and notation.
17. Explain how an M:N relationship between `Student` and `Course` is converted into tables.

## 3. Relational Model & Keys

18. Define relation, tuple, attribute, domain, degree and cardinality.
19. State any three properties of the relational model.
20. Differentiate between a super key and a candidate key with an example.
21. Explain primary key, alternate key and composite key with an example table.
22. What is a foreign key? Explain with a `Student`–`Department` example.
23. State the rules of referential integrity. What happens on `ON DELETE CASCADE`?

## 4. SQL

24. Differentiate between SQL and NoSQL databases (any three points).
25. Explain the categories of SQL commands (DDL, DML, DQL, DCL, TCL) with one command each.
26. Differentiate between `DROP` and `TRUNCATE` with SQL examples.
27. Write the logical order of execution of `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY` and `LIMIT`.
28. Explain `DISTINCT`, `AS` (alias) and `LIMIT` with one example each.
29. Explain `UPPER()`, `LOWER()`, `LENGTH()` and `SUBSTRING()` with examples.
30. What is a JOIN? Why do we need it? Explain `CROSS JOIN` with an example.
31. Explain `SELF JOIN` with an `Employee(emp_id, name, manager_id)` example to display employee and manager names.
32. Differentiate between `UNION` and `UNION ALL`. Why is `UNION ALL` faster?
33. Explain `INTERSECT` and `EXCEPT` using `Employees_India` and `Employees_USA` tables.
34. State the rules that must be followed to apply set operations on two queries.
35. Differentiate between a single-row and a multiple-row subquery with examples.
36. What is a correlated subquery? Write a query to find employees earning more than the average salary of their own department.
37. Differentiate between `IN` and `EXISTS`.
38. Differentiate between a simple view and a complex view.
39. Give three differences between a table and a view.

## 5. Normalization

40. Differentiate between trivial and non-trivial functional dependency with examples.
41. State Armstrong's three basic axioms with an example of each.
42. Explain the union, decomposition and pseudotransitivity rules.
43. Explain insertion, update and deletion anomalies with a single `Student–Department` table.
44. "Why normalize if we can use JOIN?" Answer in brief.
45. Given `R(A, B, C, D, E)` with FDs `A → B, B → C, D → E`, find `{A, D}⁺` and the candidate key.
46. Differentiate between 3NF and BCNF. Can a relation be in 3NF but not in BCNF?
47. What is denormalization? When is it used? Give two advantages.
48. Give three differences between normalization and denormalization.

## 6. Transactions, ACID & Recovery

49. What is a transaction? Explain with a money-transfer example.
50. Explain Atomicity and Durability with suitable examples.
51. Draw and explain the transaction state diagram.
52. Explain the shadow copy scheme. What is the role of the `db-pointer`?
53. State the disadvantages of the shadow copy scheme.
54. What is Write-Ahead Logging (WAL)? Why must the log be written before the database?
55. Differentiate between deferred and immediate database modification.
56. Differentiate between UNDO and REDO operations in log-based recovery.
57. What is a dirty read? Under which isolation level can it occur?

## 7. Concurrency Control

58. What is concurrency control? Why is concurrency needed in a DBMS?
59. Explain the lost update problem with an example timeline of two transactions.
60. Differentiate between a non-repeatable read and a phantom read.
61. Differentiate between a shared lock (S) and an exclusive lock (X). Draw the lock compatibility matrix.

## 8. Indexing & Query Processing

62. What is indexing? Explain the structure of an index file (search key and data pointer).
63. Differentiate between a dense index and a sparse index.
64. Differentiate between a primary index and a secondary index.
65. What is a multi-level index? Why is it needed?
66. State three advantages and three limitations of indexing.
67. List and explain the steps of query processing.
68. Differentiate between selection (σ) and projection (π) with examples.
69. Explain the nested loop join algorithm. State its advantage and disadvantage.
70. Compare hash join and sort-merge join.
71. Explain the `type` values `const`, `ref`, `range` and `ALL` in the output of `EXPLAIN`.
72. List three situations where an index is not used even if it exists.

## 9. Clustering, Partitioning, Sharding & Scaling

73. What is replication? Explain replication lag.
74. Differentiate between clustering and replication.
75. Explain how clustering, replication and load balancing work together.
76. Differentiate between scale-up (vertical scaling) and scale-out (horizontal scaling).
77. Differentiate between horizontal partitioning and vertical partitioning with examples.
78. What is connection pooling? State its benefits.
79. Explain CQRS (Command Query Responsibility Segregation) in brief.
80. What is multi-primary replication? State its challenges.
81. Explain partitioning by functionality with an example.
82. State the benefits and challenges of sharding.

## 10. PostgreSQL

83. Differentiate between SQL and PostgreSQL.
84. Give any three differences between PostgreSQL and MySQL.
85. Explain the hierarchy of server, database and schema in PostgreSQL.
86. List any six important `psql` meta-commands (`\l`, `\c`, `\dt`, `\d`, `\dn`, `\q`) with their use.
87. Explain the `CHECK` and `DEFAULT` constraints with a PostgreSQL example.
88. Differentiate between `SERIAL` and `IDENTITY` columns.
89. What is a UUID? Why is it useful in microservices? Write the command to enable UUID generation.
90. Explain the `RETURNING` clause in PostgreSQL with an `INSERT` example.
91. Differentiate between `LIKE` and `ILIKE`. Explain `COALESCE()` with an example.
92. Explain `NOW()`, `INTERVAL` and `EXTRACT()` with one example each.
93. What is a CTE? Write its basic syntax. Give two differences between a CTE and a subquery.
94. Differentiate between a stored procedure and a function in PostgreSQL.
95. Differentiate between `GROUP BY` and a window function.
96. Explain `LAG()` and `LEAD()` with an example.
97. In a Node.js + PostgreSQL project, what is the role of the `pg` Pool and the `.env` file?
98. What is JWT? How is it used to protect an API route?

## 11. Microservices

99. State three advantages and three disadvantages of monolithic architecture.
100. When should we choose a monolith and when should we choose microservices?
101. What is the "database per service" pattern? Why is it recommended?
102. Explain the role of RabbitMQ in microservices. Define producer, consumer and queue.
103. Differentiate between synchronous (REST) and asynchronous (message queue) communication between services.
104. Explain how the "Create your first microservice" student service qualifies as a microservice.
105. What is an API gateway? State three of its responsibilities.

---

# 6-Mark Questions

## 1. Introduction to DBMS & Architecture

1. Define DBMS. Explain any six characteristics of a DBMS (data sharing, security, integrity, independence, concurrency control, backup & recovery) with suitable examples.
2. Explain 1-tier, 2-tier and 3-tier DBMS architectures with neat diagrams. Compare them and state where each is used.
3. Compare the file system and DBMS in detail. Explain how a DBMS overcomes data redundancy, inconsistency and security problems using a student database example.

## 2. ER Model & ER to Tables

4. Explain the components of the ER model with notations. Draw an ER diagram for a Hospital Management System.
5. Explain the standard ER-to-relational mapping rules (strong entity with simple, composite and multivalued attributes; relationships; binary cardinality ratios) with an example for each.

## 3. Relational Model & Keys

6. Explain the components and properties of the relational model. Explain super key, candidate key, primary key, alternate key, composite key and foreign key with a single example schema.

## 4. SQL

7. Explain the SQL clauses `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`, `DISTINCT` and `LIKE` with examples on an `Employees(emp_id, name, dept, salary, city)` table.
8. Explain the different types of SQL joins (INNER, LEFT, RIGHT, FULL, CROSS, SELF) and subqueries (correlated and non-correlated) with examples.
9. Explain the types of subqueries (single-row, multiple-row, correlated, nested) with examples. Also show subqueries inside `INSERT`, `UPDATE` and `DELETE` statements.
10. What is a view? Explain the creation, updating and deletion of views. Differentiate between simple and complex views and state the advantages and disadvantages of views with a real-world example.
11. For the schema `Employee(emp_id, name, salary, dept_id)` and `Department(dept_id, dept_name)`, write SQL queries to:
    (a) list employees with department names,
    (b) find the department-wise average salary,
    (c) show departments having more than 5 employees,
    (d) find the second highest salary,
    (e) list departments with no employees.

## 5. Normalization

12. What is functional dependency? Explain trivial and non-trivial FDs and Armstrong's axioms (basic and derived rules) with examples.
13. Explain functional dependencies and attribute closure. Find the candidate key of `R(A, B, C, D)` with FDs `A → B, B → C, C → D`. Also explain insertion, deletion and update anomalies.
14. Explain 1NF, 2NF, 3NF and BCNF with a suitable example, showing the decomposition at each step.
15. Explain denormalization. Compare normalization and denormalization with a real-world example and state when denormalization is preferred.

## 6. Transactions, ACID & Recovery

16. Explain the ACID properties in detail with a bank money-transfer example.
17. Explain the shadow copy scheme in detail (db-pointer, commit point, abort and commit cases). How does it provide atomicity and durability? State its disadvantages.
18. Explain log-based recovery. Compare deferred and immediate database modification with examples, and explain when UNDO and REDO are performed after a crash.

## 7. Concurrency Control

19. Explain the states of a transaction with a state diagram. Describe the concurrency problems: lost update, dirty read, non-repeatable read and phantom read.

## 8. Indexing & Query Processing

20. Explain the types of indexing: primary index (on key and non-key attributes), dense, sparse, secondary and multi-level indexes, with diagrams.
21. Explain query processing (parsing, validation, optimization, execution) and query optimization with an example. What is a query execution plan?
22. Explain the join algorithms (nested loop, hash join, sort-merge join) with their working, advantages and disadvantages. Explain the factors considered in cost estimation.

## 9. Clustering, Partitioning, Sharding & Scaling

23. What is database clustering? Explain how it works with replication and load balancing, and state its benefits. Differentiate between clustering and replication.
24. Explain partitioning (horizontal and vertical; range, list and hash) with a PostgreSQL declarative partitioning example.
25. Explain the different stages of database scaling: query optimization & connection pooling, vertical scaling, CQRS, multi-primary replication, partitioning by functionality, sharding and multiple data centers.
26. Explain sharding with an architecture diagram. Explain shard key selection, its benefits and challenges, and compare sharding with partitioning.
27. Compare vertical scaling (scale-up) and horizontal scaling (scale-out) with diagrams, stating the advantages, disadvantages and limits of each.

## 10. PostgreSQL

28. Explain PostgreSQL and its key features. Compare PostgreSQL with MySQL, and explain the server → database → schema → table hierarchy.
29. Explain advanced PostgreSQL features: JSONB, arrays, CTEs, window functions and extensions, with a SQL example for each.
30. Explain the SQL vs PostgreSQL differences for `INSERT`, `UPDATE`, `DELETE`, auto-increment, `RETURNING`, `ILIKE`, `COALESCE` and `CASE` with examples.
31. What is a CTE? Explain CTEs with `WHERE`, aggregation, `JOIN`, multiple CTEs and `UPDATE`/`DELETE` with examples. Compare a CTE with a subquery.

## 11. Microservices

32. Explain microservices architecture with its components (services, API gateway, service registry, message broker). Compare it with a monolithic architecture.
33. Compare monolithic and microservices architecture in detail (deployment, scaling, database, fault isolation, technology, team structure) with a practical e-commerce example.
34. Explain the steps to set up a microservice using Node.js and PostgreSQL (project structure, database, environment variables, server, routes, testing). Explain why it qualifies as a microservice.
35. Explain the architecture of an E-commerce microservices backend (user, product, order, payment services). Explain database design per service and important production considerations.
36. Explain asynchronous communication using RabbitMQ with the User Service → Notification Service example. Explain the producer, queue and consumer, and the complete message flow.
37. Explain microservice data management: database per service, Saga pattern for distributed transactions, and why UUIDs are preferred as primary keys in microservices.
