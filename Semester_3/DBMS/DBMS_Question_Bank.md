# DBMS Theory Question Bank

## Section B: 3-Mark Questions (40)

1. Define entity, attribute and relationship in the ER model.
2. Differentiate between a strong entity and a weak entity.
3. Differentiate between DELETE, TRUNCATE and DROP.
4. Differentiate between the WHERE and HAVING clauses.
5. Differentiate between INNER JOIN and LEFT JOIN.
6. What is normalization? Why is it needed?
7. Define 2NF and 3NF.
8. What is a functional dependency? Give an example.
9. Define the ACID properties.
10. What is an index? Differentiate between clustered and non-clustered indexes.
11. State two disadvantages of creating too many indexes.
12. Explain COMMIT, ROLLBACK and SAVEPOINT.
13. What is a transaction? Name its states.
14. What is database clustering?
15. Differentiate between partitioning and sharding.
16. What is a shard key? Why is its choice important?
17. Name the types of partitioning (range, list, hash) with one line each.
18. What is PostgreSQL? Name two of its key features.
19. State the purpose of VACUUM in PostgreSQL.
20. Differentiate between JSON and JSONB in PostgreSQL.
21. Name four index types supported by PostgreSQL.
22. State the purpose of EXPLAIN ANALYZE in PostgreSQL.
23. Define microservices architecture.
24. What is the role of an API gateway?
25. Give two differences between monolithic and microservices architecture.
26. Differentiate between a super key and a candidate key.
27. Differentiate between a primary key and a foreign key.
28. What is cardinality in the ER model? Name its types.
29. What is a partial dependency? Give an example.
30. What is a transitive dependency? Give an example.
31. State the condition for BCNF. How does it differ from 3NF?
32. What is a lossless-join decomposition?
33. What is dependency preservation in decomposition?
34. List the steps of query processing.
35. What is query optimization? Why is it needed?
36. What is a correlated subquery? Give an example.
37. Differentiate between the IN and EXISTS operators.
38. What is a composite index? When is it useful?
39. What is a deadlock? State one method to handle it.
40. Differentiate between a shared lock and an exclusive lock.

## Section C: 6-Mark Questions (25)

1. Explain the components of the ER model with notations. Draw an ER diagram for a Hospital Management System.

2. For the schema `Employee(emp_id, name, salary, dept_id)` and `Department(dept_id, dept_name)`, write SQL queries to:
   1. List employees with department names.
   2. Find the department-wise average salary.
   3. Show departments having more than 5 employees.
   4. Find the second highest salary.
   5. List departments with no employees.

3. Explain the different types of SQL joins (INNER, LEFT, RIGHT, FULL, CROSS, SELF) and subqueries (correlated and non-correlated) with examples.

4. Explain 1NF, 2NF, 3NF and BCNF with a suitable example, showing the decomposition at each step.

5. Explain functional dependencies and attribute closure. Find the candidate key of R(A, B, C, D) with FDs A → B, B → C, C → D. Also explain insertion, deletion and update anomalies.

6. Explain the ACID properties in detail with a bank money-transfer example.

7. Explain the states of a transaction with a state diagram. Describe the concurrency problems: lost update, dirty read, non-repeatable read and phantom read.

8. Explain partitioning (horizontal and vertical; range, list and hash) with a PostgreSQL declarative partitioning example.

9. Explain advanced PostgreSQL features: JSONB, arrays, CTEs, window functions and extensions, with a SQL example for each.

10. Explain microservices architecture with its components (services, API gateway, service registry, message broker). Compare it with a monolithic architecture.

11. Explain super key, candidate key, primary key, alternate key, composite key and foreign key using a Student–Course example.

12. Draw an ER diagram for a Library Management System including a weak entity and an M:N relationship. Convert it into relational tables.

13. For R(A, B, C, D, E) with FDs A → B, B → C and CD → E, find the candidate key using attribute closure, identify the highest normal form and decompose the relation up to 3NF.

14. Explain lossless-join and dependency-preserving decomposition with suitable examples.

15. Explain the steps of query processing (parsing, translation, optimization and execution) with a neat diagram.

16. For the schema `Student(student_id, name, marks, course_id)` and `Course(course_id, course_name)`, write SQL queries to:
    1. Display each student with the course name.
    2. Find students scoring above the average marks.
    3. Find the topper of each course using a correlated subquery.
    4. Count the students in each course.
    5. List courses with no students.

17. Explain indexing in DBMS. Compare B-tree and hash indexes, and state when an index should not be used.

18. Explain lock-based concurrency control, Two-Phase Locking (2PL) and Strict 2PL. How are deadlocks detected and prevented?

19. Explain database clustering. Compare active-active and active-passive clusters, and describe failover.

20. Explain sharding strategies (range, hash and directory-based) with their advantages and challenges.

21. Consider an `Employees` table containing `employee_id`, `employee_name`, `department_id` and `salary`.
    1. Write an SQL query to retrieve employees whose salary is greater than 30,000.
    2. Write an SQL query to display employees department-wise in descending order of salary.
    3. Explain how query optimization can improve the execution of these queries.

22. Explain the different types of constraints supported by PostgreSQL (PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL and CHECK) with suitable SQL examples. Also explain why constraints are important for maintaining data integrity.

23. Explain the SQL isolation levels and state which concurrency problems each level prevents.

24. Explain database clustering and its working with a suitable real-world example. Also describe the role of replication, load balancing and failover in database clustering.

25. Consider an `Employees` table containing `employee_id`, `employee_name`, `department_id` and `salary`.
    1. Write an SQL query to calculate the average salary of each department.
    2. Write an SQL query to retrieve employees whose salary is greater than the average salary of their respective departments.
    3. Explain how a correlated subquery works in the above query.

26. What is Concurrency control in DBMS? Explain shared locks and exclusive locks with suitable examples. Also describe how locking helps maintain data consistency. 
