# DBMS MCQ Bank

## 1. Introduction to DBMS & Architecture

**Q1. Raw, unprocessed facts are called:**

- a) Knowledge
- b) Information
- c) Report
- d) Data

**Answer:** d) Data

**Q2. Processed and meaningful data is called:**

- a) Record
- b) Field
- c) Information
- d) Data

**Answer:** c) Information

**Q3. Which of the following is NOT a DBMS software?**

- a) MySQL
- b) Oracle
- c) PostgreSQL
- d) MS Word

**Answer:** d) MS Word

**Q4. Which problem of the file system is reduced by a DBMS?**

- a) Fast access
- b) Low cost
- c) Data redundancy
- d) Simplicity

**Answer:** c) Data redundancy

**Q5. The ability to change the schema at one level without affecting the next higher level is called:**

- a) Data integrity
- b) Data security
- c) Data sharing
- d) Data independence

**Answer:** d) Data independence

**Q6. Ensuring that data is accurate and follows rules (e.g., age cannot be negative) is called:**

- a) Concurrency
- b) Backup
- c) Redundancy
- d) Data integrity

**Answer:** d) Data integrity

**Q7. Which DBMS characteristic allows multiple users to access data at the same time safely?**

- a) Data independence
- b) Backup and recovery
- c) Concurrency control
- d) Normalization

**Answer:** c) Concurrency control

**Q8. Which of the following is a disadvantage of a DBMS?**

- a) Reduced redundancy
- b) Data sharing
- c) High cost of hardware and software
- d) Better data security

**Answer:** c) High cost of hardware and software

**Q9. In 1-tier architecture:**

- a) The client, server and database are on the same system
- b) An application server is always used
- c) The client and database are on different machines
- d) A web browser is required

**Answer:** a) The client, server and database are on the same system

**Q10. In 2-tier architecture, the client application communicates with the database using APIs like:**

- a) FTP and SSH
- b) DNS and DHCP
- c) ODBC and JDBC
- d) SMTP and POP3

**Answer:** c) ODBC and JDBC

**Q11. In 3-tier architecture, the middle tier is the:**

- a) Client
- b) Database server
- c) Network cable
- d) Application server

**Answer:** d) Application server

**Q12. A major limitation of 1-tier architecture is that it is:**

- a) Difficult to install
- b) Dependent on the internet
- c) Very costly
- d) Limited to a single user

**Answer:** d) Limited to a single user

**Q13. Which architecture is most suitable for large web applications?**

- a) 0-tier
- b) 1-tier
- c) 3-tier
- d) 2-tier

**Answer:** c) 3-tier

**Q14. Which is an example of a local database used in 1-tier architecture?**

- a) Cassandra cluster
- b) MongoDB Atlas
- c) Oracle RAC cluster
- d) SQLite or MS Access file

**Answer:** d) SQLite or MS Access file

**Q15. In 3-tier architecture, the client:**

- a) Communicates only with the application server
- b) Directly accesses the database
- c) Manages transactions on disk
- d) Stores the complete database

**Answer:** a) Communicates only with the application server

## 2. ER Model & ER to Tables

**Q16. The ER model was proposed by:**

- a) Charles Babbage
- b) Peter Chen
- c) Raymond Boyce
- d) E. F. Codd

**Answer:** b) Peter Chen

**Q17. In an ER diagram, an entity set is represented by a:**

- a) Ellipse
- b) Line
- c) Diamond
- d) Rectangle

**Answer:** d) Rectangle

**Q18. In an ER diagram, an attribute is represented by an:**

- a) Rectangle
- b) Double rectangle
- c) Ellipse
- d) Diamond

**Answer:** c) Ellipse

**Q19. In an ER diagram, a relationship is represented by a:**

- a) Triangle
- b) Ellipse
- c) Rectangle
- d) Diamond

**Answer:** d) Diamond

**Q20. A multivalued attribute is represented by a:**

- a) Double ellipse
- b) Dashed ellipse
- c) Underlined ellipse
- d) Double rectangle

**Answer:** a) Double ellipse

**Q21. A derived attribute is represented by a:**

- a) Dashed ellipse
- b) Diamond
- c) Rectangle
- d) Double ellipse

**Answer:** a) Dashed ellipse

**Q22. A key attribute is shown in an ER diagram by:**

- a) Underlining its name
- b) A bold diamond
- c) A double ellipse
- d) A dashed ellipse

**Answer:** a) Underlining its name

**Q23. The identifying relationship of a weak entity is shown by a:**

- a) Single diamond
- b) Dashed rectangle
- c) Ellipse
- d) Double diamond

**Answer:** d) Double diamond

**Q24. Age calculated from Date of Birth is an example of a:**

- a) Multivalued attribute
- b) Key attribute
- c) Derived attribute
- d) Composite attribute

**Answer:** c) Derived attribute

**Q25. Name divided into first, middle and last name is an example of a:**

- a) Derived attribute
- b) Composite attribute
- c) Simple attribute
- d) Multivalued attribute

**Answer:** b) Composite attribute

**Q26. A student having more than one phone number is an example of a:**

- a) Single-valued attribute
- b) Key attribute
- c) Multivalued attribute
- d) Derived attribute

**Answer:** c) Multivalued attribute

**Q27. A weak entity:**

- a) Cannot participate in any relationship
- b) Has no attributes
- c) Has its own primary key
- d) Depends on a strong entity for its identification

**Answer:** d) Depends on a strong entity for its identification

**Q28. A relationship involving three entity sets has degree:**

- a) Unary
- b) Quaternary
- c) Ternary
- d) Binary

**Answer:** c) Ternary

**Q29. 'Employee manages Employee' is an example of a:**

- a) Weak relationship
- b) Binary relationship
- c) Unary (recursive) relationship
- d) Ternary relationship

**Answer:** c) Unary (recursive) relationship

**Q30. A student enrolls in many courses and a course has many students. The cardinality is:**

- a) M:N
- b) 1:1
- c) 1:N
- d) N:1

**Answer:** a) M:N

**Q31. A department has many employees, but each employee belongs to one department. The cardinality is:**

- a) M:N
- b) 1:N
- c) 1:1 recursive
- d) 1:1

**Answer:** b) 1:N

**Q32. Total participation is shown in an ER diagram by a:**

- a) Double line
- b) Curved arrow
- c) Dashed line
- d) Single line

**Answer:** a) Double line

**Q33. If every entity in an entity set must take part in a relationship, it is called:**

- a) Total participation
- b) Partial participation
- c) Weak participation
- d) Optional participation

**Answer:** a) Total participation

**Q34. An M:N relationship between two entities is converted into a minimum of:**

- a) 1 table
- b) 4 tables
- c) 3 tables
- d) 2 tables

**Answer:** c) 3 tables

**Q35. A multivalued attribute is converted into:**

- a) A single column in the same table
- b) A derived column
- c) A separate table with the entity's primary key
- d) Nothing; it is ignored

**Answer:** c) A separate table with the entity's primary key

**Q36. For a 1:N relationship, the primary key of the '1' side is added as a foreign key to:**

- a) The '1' side table
- b) A new relationship table
- c) Both tables
- d) The 'N' side table

**Answer:** d) The 'N' side table

**Q37. When a composite attribute is converted into a table:**

- a) It is stored as one column
- b) Only its simple component attributes become columns
- c) It becomes a separate table
- d) It is dropped

**Answer:** b) Only its simple component attributes become columns

## 3. Relational Model & Keys

**Q38. The relational model was proposed by:**

- a) E. F. Codd
- b) Raymond Boyce
- c) Peter Chen
- d) James Gosling

**Answer:** a) E. F. Codd

**Q39. A row in a relation is called a:**

- a) Attribute
- b) Tuple
- c) Degree
- d) Domain

**Answer:** b) Tuple

**Q40. The number of attributes in a relation is called its:**

- a) Key
- b) Cardinality
- c) Domain
- d) Degree

**Answer:** d) Degree

**Q41. The number of tuples in a relation is called its:**

- a) Domain
- b) Degree
- c) Cardinality
- d) Schema

**Answer:** c) Cardinality

**Q42. The set of allowed values for an attribute is called its:**

- a) Relation
- b) Tuple
- c) Domain
- d) Key

**Answer:** c) Domain

**Q43. A minimal super key is called a:**

- a) Composite key
- b) Primary key
- c) Foreign key
- d) Candidate key

**Answer:** d) Candidate key

**Q44. Candidate keys that are not chosen as the primary key are called:**

- a) Composite keys
- b) Alternate keys
- c) Super keys
- d) Foreign keys

**Answer:** b) Alternate keys

**Q45. A primary key cannot contain:**

- a) Only numbers
- b) Duplicate values and NULL values
- c) More than one row
- d) Only text

**Answer:** b) Duplicate values and NULL values

**Q46. A key made of two or more attributes is called a:**

- a) Foreign key
- b) Composite key
- c) Unique key
- d) Alternate key

**Answer:** b) Composite key

**Q47. A foreign key refers to the:**

- a) Alternate key only
- b) Any column of the same table
- c) Index of a table
- d) Primary key of another (or the same) table

**Answer:** d) Primary key of another (or the same) table

**Q48. What does ON DELETE CASCADE do?**

- a) Prevents deleting the parent row
- b) Sets the child rows to NULL
- c) Deletes the matching child rows automatically
- d) Does nothing

**Answer:** c) Deletes the matching child rows automatically

## 4. SQL

**Q49. SQL stands for:**

- a) Standard Question Language
- b) Structured Query Language
- c) Simple Query Language
- d) Sequential Query Language

**Answer:** b) Structured Query Language

**Q50. CREATE, ALTER and DROP are:**

- a) DML commands
- b) DCL commands
- c) TCL commands
- d) DDL commands

**Answer:** d) DDL commands

**Q51. GRANT and REVOKE are:**

- a) TCL commands
- b) DDL commands
- c) DML commands
- d) DCL commands

**Answer:** d) DCL commands

**Q52. COMMIT and ROLLBACK are:**

- a) DDL commands
- b) DCL commands
- c) DML commands
- d) TCL commands

**Answer:** d) TCL commands

**Q53. Which command removes all rows but keeps the table structure?**

- a) TRUNCATE
- b) RENAME
- c) ALTER
- d) DROP

**Answer:** a) TRUNCATE

**Q54. Which command removes both the table structure and its data?**

- a) DROP
- b) TRUNCATE
- c) UPDATE
- d) DELETE

**Answer:** a) DROP

**Q55. Which command is used to add a new column to an existing table?**

- a) MODIFY TABLE
- b) ALTER TABLE ... ADD
- c) INSERT INTO
- d) UPDATE

**Answer:** b) ALTER TABLE ... ADD

**Q56. Which clause filters rows before grouping?**

- a) WHERE
- b) LIMIT
- c) HAVING
- d) ORDER BY

**Answer:** a) WHERE

**Q57. The default sorting order of ORDER BY is:**

- a) Ascending
- b) Descending
- c) Random
- d) Insertion order

**Answer:** a) Ascending

**Q58. Which keyword removes duplicate rows from the result?**

- a) UNIQUE
- b) DIFFERENT
- c) GROUP
- d) DISTINCT

**Answer:** d) DISTINCT

**Q59. Which clause is executed first in the logical order of a SELECT query?**

- a) WHERE
- b) ORDER BY
- c) SELECT
- d) FROM

**Answer:** d) FROM

**Q60. The condition LIKE 'A%' finds names that:**

- a) Are exactly A
- b) Start with A
- c) Contain only A
- d) End with A

**Answer:** b) Start with A

**Q61. In the LIKE operator, the '_' wildcard matches:**

- a) Zero or more characters
- b) Only digits
- c) Only spaces
- d) Exactly one character

**Answer:** d) Exactly one character

**Q62. LIMIT 5 in a query:**

- a) Sorts 5 rows
- b) Returns only the 5th row
- c) Returns only the first 5 rows
- d) Skips the first 5 rows

**Answer:** c) Returns only the first 5 rows

**Q63. The AS keyword is used to:**

- a) Create a table
- b) Filter rows
- c) Give an alias to a column or table
- d) Join two tables

**Answer:** c) Give an alias to a column or table

**Q64. LENGTH('DBMS') returns:**

- a) 4
- b) 3
- c) Error
- d) 5

**Answer:** a) 4

**Q65. UPPER('sql') returns:**

- a) Error
- b) SQL
- c) sql
- d) Sql

**Answer:** b) SQL

**Q66. SUBSTRING('DATABASE', 1, 4) returns:**

- a) ATAB
- b) BASE
- c) DATA
- d) DAT

**Answer:** c) DATA

**Q67. A CASE statement must end with the keyword:**

- a) STOP
- b) EXIT
- c) END
- d) FINISH

**Answer:** c) END

**Q68. If no WHEN condition matches and there is no ELSE, CASE returns:**

- a) An empty string
- b) 0
- c) An error
- d) NULL

**Answer:** d) NULL

**Q69. INNER JOIN returns:**

- a) Only the matching rows from both tables
- b) The Cartesian product
- c) All rows from both tables
- d) All rows from the left table

**Answer:** a) Only the matching rows from both tables

**Q70. LEFT JOIN returns:**

- a) Only matching rows
- b) All rows from the left table and matching rows from the right table
- c) All rows from the right table
- d) No rows

**Answer:** b) All rows from the left table and matching rows from the right table

**Q71. A CROSS JOIN between a table of 3 rows and a table of 4 rows returns:**

- a) 3 rows
- b) 7 rows
- c) 4 rows
- d) 12 rows

**Answer:** d) 12 rows

**Q72. Joining a table with itself is called a:**

- a) Cross join
- b) Outer join
- c) Self join
- d) Natural join

**Answer:** c) Self join

**Q73. Which join returns all rows from both tables, with NULLs where there is no match?**

- a) LEFT JOIN
- b) CROSS JOIN
- c) FULL OUTER JOIN
- d) INNER JOIN

**Answer:** c) FULL OUTER JOIN

**Q74. UNION:**

- a) Returns only common rows
- b) Combines results and removes duplicates
- c) Returns rows of the first query not in the second
- d) Combines results and keeps duplicates

**Answer:** b) Combines results and removes duplicates

**Q75. UNION ALL is faster than UNION because it:**

- a) Returns fewer columns
- b) Does not remove duplicates
- c) Uses an index
- d) Sorts the result

**Answer:** b) Does not remove duplicates

**Q76. INTERSECT returns:**

- a) Rows of the first query only
- b) The Cartesian product
- c) All rows of both queries
- d) Rows common to both queries

**Answer:** d) Rows common to both queries

**Q77. EXCEPT returns:**

- a) Rows common to both queries
- b) Only duplicate rows
- c) All rows
- d) Rows of the first query that are not in the second

**Answer:** d) Rows of the first query that are not in the second

**Q78. To apply a set operation, both queries must have:**

- a) The same table name
- b) The same WHERE clause
- c) The same number of rows
- d) The same number of columns with compatible data types

**Answer:** d) The same number of columns with compatible data types

**Q79. A subquery is:**

- a) A query written inside another query
- b) An index
- c) A view
- d) A trigger

**Answer:** a) A query written inside another query

**Q80. A subquery that runs once for every row of the outer query is a:**

- a) Scalar subquery
- b) Correlated subquery
- c) Single-row subquery
- d) Nested subquery

**Answer:** b) Correlated subquery

**Q81. Which operator is commonly used with a multiple-row subquery?**

- a) >
- b) IN
- c) <>
- d) =

**Answer:** b) IN

**Q82. EXISTS returns TRUE when the subquery:**

- a) Returns at least one row
- b) Returns zero rows
- c) Returns NULL
- d) Gives an error

**Answer:** a) Returns at least one row

**Q83. A view is a:**

- a) Virtual table based on a query
- b) Database backup
- c) Physical copy of a table
- d) Type of index

**Answer:** a) Virtual table based on a query

**Q84. Which command removes a view?**

- a) REMOVE VIEW
- b) TRUNCATE VIEW
- c) DROP VIEW
- d) DELETE VIEW

**Answer:** c) DROP VIEW

**Q85. A view created using joins or aggregate functions on multiple tables is a:**

- a) Temporary table
- b) Base table
- c) Complex view
- d) Simple view

**Answer:** c) Complex view

## 5. Normalization

**Q86. Normalization mainly reduces:**

- a) Data security
- b) Number of users
- c) Data redundancy
- d) Query speed

**Answer:** c) Data redundancy

**Q87. The functional dependency X → Y means:**

- a) Y determines X
- b) X determines Y
- c) X equals Y
- d) X and Y are independent

**Answer:** b) X determines Y

**Q88. In the FD X → Y, X is called the:**

- a) Dependent
- b) Tuple
- c) Domain
- d) Determinant

**Answer:** d) Determinant

**Q89. {roll_no, name} → name is a:**

- a) Partial dependency
- b) Transitive dependency
- c) Trivial functional dependency
- d) Non-trivial functional dependency

**Answer:** c) Trivial functional dependency

**Q90. 'If Y ⊆ X, then X → Y' is the:**

- a) Transitivity rule
- b) Reflexivity rule
- c) Union rule
- d) Augmentation rule

**Answer:** b) Reflexivity rule

**Q91. 'If X → Y and Y → Z, then X → Z' is the:**

- a) Decomposition rule
- b) Transitivity rule
- c) Augmentation rule
- d) Reflexivity rule

**Answer:** b) Transitivity rule

**Q92. 'If X → Y, then XZ → YZ' is the:**

- a) Reflexivity rule
- b) Pseudotransitivity rule
- c) Union rule
- d) Augmentation rule

**Answer:** d) Augmentation rule

**Q93. 'If X → Y and X → Z, then X → YZ' is the:**

- a) Augmentation rule
- b) Decomposition rule
- c) Union rule
- d) Transitivity rule

**Answer:** c) Union rule

**Q94. 'If X → YZ, then X → Y and X → Z' is the:**

- a) Decomposition rule
- b) Reflexivity rule
- c) Augmentation rule
- d) Union rule

**Answer:** a) Decomposition rule

**Q95. Not being able to add a new department until at least one student joins it is an:**

- a) Insertion anomaly
- b) Join anomaly
- c) Deletion anomaly
- d) Update anomaly

**Answer:** a) Insertion anomaly

**Q96. Deleting the last student of a department also loses the department's details. This is a:**

- a) Update anomaly
- b) Deletion anomaly
- c) Insertion anomaly
- d) Join anomaly

**Answer:** b) Deletion anomaly

**Q97. Changing the HOD name in many rows and missing one row causes an:**

- a) Deletion anomaly
- b) Join anomaly
- c) Insertion anomaly
- d) Update anomaly

**Answer:** d) Update anomaly

**Q98. A relation is in 1NF when:**

- a) It has no partial dependency
- b) Every determinant is a candidate key
- c) It has no transitive dependency
- d) All attributes contain atomic values

**Answer:** d) All attributes contain atomic values

**Q99. 2NF removes:**

- a) Foreign keys
- b) Transitive dependency
- c) Partial dependency
- d) Multivalued attributes

**Answer:** c) Partial dependency

**Q100. 3NF removes:**

- a) Atomic values
- b) Partial dependency
- c) Primary keys
- d) Transitive dependency

**Answer:** d) Transitive dependency

**Q101. A relation is in BCNF if, for every non-trivial FD X → Y:**

- a) Y is a candidate key
- b) Y is a prime attribute
- c) X is a super key
- d) X is a non-prime attribute

**Answer:** c) X is a super key

**Q102. A partial dependency can exist only when the primary key is:**

- a) A single attribute
- b) Composite
- c) NULL
- d) A foreign key

**Answer:** b) Composite

**Q103. Which normal form is the strictest among these?**

- a) 1NF
- b) BCNF
- c) 3NF
- d) 2NF

**Answer:** b) BCNF

**Q104. For R(A, B, C) with A → B and B → C, the candidate key is:**

- a) C
- b) A
- c) BC
- d) B

**Answer:** b) A

**Q105. Denormalization is mainly done to:**

- a) Reduce redundancy
- b) Increase anomalies
- c) Remove all keys
- d) Improve read/query performance

**Answer:** d) Improve read/query performance

## 6. Transactions, ACID & Recovery

**Q106. A transaction is:**

- a) An index
- b) A single logical unit of work
- c) A table
- d) A schema

**Answer:** b) A single logical unit of work

**Q107. The 'all or nothing' property of a transaction is:**

- a) Durability
- b) Consistency
- c) Atomicity
- d) Isolation

**Answer:** c) Atomicity

**Q108. Committed changes surviving a system crash is ensured by:**

- a) Consistency
- b) Durability
- c) Atomicity
- d) Isolation

**Answer:** b) Durability

**Q109. A transaction taking the database from one valid state to another valid state is:**

- a) Atomicity
- b) Isolation
- c) Durability
- d) Consistency

**Answer:** d) Consistency

**Q110. Concurrent transactions not interfering with each other is ensured by:**

- a) Atomicity
- b) Consistency
- c) Isolation
- d) Durability

**Answer:** c) Isolation

**Q111. After its last statement executes but before commit, a transaction is in the:**

- a) Aborted state
- b) Active state
- c) Partially committed state
- d) Failed state

**Answer:** c) Partially committed state

**Q112. After a rollback, a transaction enters the:**

- a) Aborted state
- b) Partially committed state
- c) Active state
- d) Committed state

**Answer:** a) Aborted state

**Q113. Which command undoes the changes of the current transaction?**

- a) COMMIT
- b) ROLLBACK
- c) SAVEPOINT
- d) END

**Answer:** b) ROLLBACK

**Q114. SAVEPOINT is used to:**

- a) Save the database to disk
- b) Commit the transaction
- c) Lock a table
- d) Mark a point to which a transaction can be partially rolled back

**Answer:** d) Mark a point to which a transaction can be partially rolled back

**Q115. In the shadow copy scheme, a transaction is committed when:**

- a) The user logs out
- b) The log file is cleared
- c) The old copy is deleted
- d) The db-pointer is updated to point to the new copy

**Answer:** d) The db-pointer is updated to point to the new copy

**Q116. The main disadvantage of the shadow copy scheme is:**

- a) It does not provide atomicity
- b) It does not provide durability
- c) Copying the entire database is inefficient for large databases
- d) It requires a log file

**Answer:** c) Copying the entire database is inefficient for large databases

**Q117. In Write-Ahead Logging (WAL), the log record is written:**

- a) Never
- b) Before the database is updated
- c) After the database is updated
- d) Only at commit

**Answer:** b) Before the database is updated

**Q118. In the log record <T1, A, 100, 500>, the values 100 and 500 are:**

- a) New value and old value
- b) Row number and column number
- c) Old value and new value
- d) Transaction ID and time

**Answer:** c) Old value and new value

**Q119. The UNDO operation uses the:**

- a) Neither value
- b) Both values
- c) New value
- d) Old value

**Answer:** d) Old value

**Q120. REDO is applied to transactions that:**

- a) Were never started
- b) Are still active
- c) Committed but whose changes were lost in a crash
- d) Failed before commit

**Answer:** c) Committed but whose changes were lost in a crash

**Q121. In deferred database modification, the database is updated:**

- a) Before the transaction starts
- b) Only after the transaction commits
- c) Never
- d) Immediately after each write

**Answer:** b) Only after the transaction commits

**Q122. Deferred database modification requires:**

- a) Only REDO
- b) Neither UNDO nor REDO
- c) Both UNDO and REDO
- d) Only UNDO

**Answer:** a) Only REDO

**Q123. Immediate database modification may require:**

- a) Only REDO
- b) Both UNDO and REDO
- c) Only UNDO
- d) Neither UNDO nor REDO

**Answer:** b) Both UNDO and REDO

**Q124. Dirty reads are possible at the isolation level:**

- a) READ COMMITTED
- b) SERIALIZABLE
- c) READ UNCOMMITTED
- d) REPEATABLE READ

**Answer:** c) READ UNCOMMITTED

**Q125. The highest (strictest) isolation level is:**

- a) REPEATABLE READ
- b) READ COMMITTED
- c) SERIALIZABLE
- d) READ UNCOMMITTED

**Answer:** c) SERIALIZABLE

## 7. Concurrency Control

**Q126. Concurrency control ensures:**

- a) Faster indexing
- b) Normalization of tables
- c) Correct results when multiple transactions run at the same time
- d) Regular backups

**Answer:** c) Correct results when multiple transactions run at the same time

**Q127. When two transactions update the same data and one update is overwritten, it is called:**

- a) Deadlock
- b) Lost update
- c) Dirty read
- d) Phantom read

**Answer:** b) Lost update

**Q128. Reading the same row twice in a transaction and getting different values is a:**

- a) Lost update
- b) Dirty read
- c) Non-repeatable read
- d) Phantom read

**Answer:** c) Non-repeatable read

**Q129. Running the same query twice in a transaction and getting new rows the second time is a:**

- a) Phantom read
- b) Lost update
- c) Dirty read
- d) Non-repeatable read

**Answer:** a) Phantom read

**Q130. A shared (S) lock allows a transaction to:**

- a) Delete the table
- b) Only write the data
- c) Read and write the data
- d) Only read the data

**Answer:** d) Only read the data

**Q131. An exclusive (X) lock allows the holding transaction to:**

- a) Read and write the data
- b) Only read the data
- c) Do nothing
- d) Share the write with others

**Answer:** a) Read and write the data

**Q132. A shared lock is compatible with:**

- a) Both shared and exclusive locks
- b) An exclusive lock
- c) No lock
- d) Another shared lock

**Answer:** d) Another shared lock

**Q133. An exclusive lock is compatible with:**

- a) No other lock
- b) Both shared and exclusive locks
- c) Another exclusive lock
- d) A shared lock

**Answer:** a) No other lock

**Q134. Which SQL statement takes an exclusive lock on the selected rows?**

- a) LOCK VIEW
- b) SELECT ... FOR SHARE
- c) GRANT LOCK
- d) SELECT ... FOR UPDATE

**Answer:** d) SELECT ... FOR UPDATE

**Q135. Locks held by a transaction are released on:**

- a) COMMIT or ROLLBACK
- b) SELECT
- c) CREATE TABLE
- d) INSERT

**Answer:** a) COMMIT or ROLLBACK

## 8. Indexing & Query Processing

**Q136. The main purpose of indexing is to:**

- a) Save storage space
- b) Speed up data retrieval by reducing disk I/O
- c) Remove redundancy
- d) Encrypt data

**Answer:** b) Speed up data retrieval by reducing disk I/O

**Q137. An index entry consists of:**

- a) A table and a view
- b) A search key and a data pointer
- c) A primary key and a foreign key
- d) A row and a column

**Answer:** b) A search key and a data pointer

**Q138. A primary index is built when the data file is:**

- a) Empty
- b) Not sorted
- c) Sorted on the search key
- d) Hashed

**Answer:** c) Sorted on the search key

**Q139. A dense index has:**

- a) An entry for only some search-key values
- b) No entries
- c) Only one entry
- d) An entry for every search-key value

**Answer:** d) An entry for every search-key value

**Q140. A sparse index has:**

- a) Duplicate entries only
- b) An entry for only some search-key values
- c) An entry for every search-key value
- d) No pointers

**Answer:** b) An entry for only some search-key values

**Q141. A secondary index is used when the data file is:**

- a) Not sorted by the search key
- b) Sorted by the search key
- c) Very small
- d) Empty

**Answer:** a) Not sorted by the search key

**Q142. A secondary index is also called a:**

- a) Multi-level index
- b) Clustering index
- c) Sparse index
- d) Non-clustering index

**Answer:** d) Non-clustering index

**Q143. A multi-level index is used when:**

- a) The index is too large to fit in memory
- b) The table is very small
- c) The data is unsorted
- d) There is no primary key

**Answer:** a) The index is too large to fit in memory

**Q144. A limitation of indexing is:**

- a) Extra storage and slower INSERT/UPDATE/DELETE
- b) Sorted results
- c) Faster SELECT queries
- d) Less disk I/O

**Answer:** a) Extra storage and slower INSERT/UPDATE/DELETE

**Q145. The first step of query processing is:**

- a) Optimization
- b) Validation
- c) Parsing
- d) Execution

**Answer:** c) Parsing

**Q146. The selection operation (σ) picks:**

- a) Columns
- b) Rows
- c) Tables
- d) Indexes

**Answer:** b) Rows

**Q147. The projection operation (π) picks:**

- a) Keys
- b) Columns
- c) Rows
- d) Joins

**Answer:** b) Columns

**Q148. The join algorithm that compares every row of one table with every row of the other is:**

- a) Index join
- b) Nested loop join
- c) Hash join
- d) Sort-merge join

**Answer:** b) Nested loop join

**Q149. In EXPLAIN output, type = ALL means:**

- a) A full table scan
- b) An index lookup
- c) A constant lookup
- d) A range scan

**Answer:** a) A full table scan

**Q150. An index is usually NOT used for the condition:**

- a) name LIKE '%abc'
- b) name LIKE 'abc%'
- c) id = 5
- d) id BETWEEN 1 AND 10

**Answer:** a) name LIKE '%abc'

## 9. Clustering, Partitioning, Sharding & Scaling

**Q151. Database clustering means:**

- a) A group of connected servers working together as one system
- b) Using one powerful server
- c) Creating an index
- d) Sorting a table

**Answer:** a) A group of connected servers working together as one system

**Q152. Moving the database service from a failed server to another server is called:**

- a) Pooling
- b) Failover
- c) Sharding
- d) Replication

**Answer:** b) Failover

**Q153. A load balancer:**

- a) Distributes requests among available servers
- b) Stores the data
- c) Encrypts data
- d) Takes backups

**Answer:** a) Distributes requests among available servers

**Q154. Replication means:**

- a) Deleting old data
- b) Splitting a table by columns
- c) Compressing tables
- d) Maintaining copies of data on multiple servers

**Answer:** d) Maintaining copies of data on multiple servers

**Q155. Replication lag is the:**

- a) Lock waiting time
- b) Network failure time
- c) Delay in copying changes from the primary to a replica
- d) Time taken by a slow query

**Answer:** c) Delay in copying changes from the primary to a replica

**Q156. Vertical scaling (scale-up) means:**

- a) Adding more servers
- b) Creating shards
- c) Creating partitions
- d) Increasing the CPU/RAM of one machine

**Answer:** d) Increasing the CPU/RAM of one machine

**Q157. Horizontal scaling (scale-out) means:**

- a) Buying a bigger machine
- b) Adding more machines
- c) Adding more indexes
- d) Adding more columns

**Answer:** b) Adding more machines

**Q158. A main limitation of vertical scaling is:**

- a) Replication lag
- b) A hardware limit and a single point of failure
- c) The complexity of sharding
- d) Too many servers

**Answer:** b) A hardware limit and a single point of failure

**Q159. Horizontal partitioning splits a table by:**

- a) Rows
- b) Indexes
- c) Columns
- d) Databases

**Answer:** a) Rows

**Q160. Vertical partitioning splits a table by:**

- a) Servers
- b) Indexes
- c) Columns
- d) Rows

**Answer:** c) Columns

**Q161. Partitioning orders by year (2023, 2024, 2025) is:**

- a) Hash partitioning
- b) Vertical partitioning
- c) List partitioning
- d) Range partitioning

**Answer:** d) Range partitioning

**Q162. Partitioning customers by region values ('North', 'South') is:**

- a) List partitioning
- b) Vertical partitioning
- c) Hash partitioning
- d) Range partitioning

**Answer:** a) List partitioning

**Q163. Hash partitioning:**

- a) Splits data by date ranges
- b) Splits data by columns
- c) Splits data by an explicit list of values
- d) Uses a hash function on a key to spread rows evenly

**Answer:** d) Uses a hash function on a key to spread rows evenly

**Q164. Sharding means:**

- a) Taking a backup
- b) Creating an index
- c) Making one server more powerful
- d) Storing parts of the data on different servers

**Answer:** d) Storing parts of the data on different servers

**Q165. Connection pooling means:**

- a) Reusing a set of already open database connections
- b) Opening a new connection for every request
- c) Merging two databases
- d) Sharding the database

**Answer:** a) Reusing a set of already open database connections

**Q166. CQRS stands for the idea of:**

- a) Separating read and write operations
- b) Merging reads and writes
- c) Compressing queries
- d) Caching only reads

**Answer:** a) Separating read and write operations

**Q167. In multi-primary replication:**

- a) No node accepts writes
- b) Only one node accepts writes
- c) Multiple nodes accept write operations
- d) Nodes only accept reads

**Answer:** c) Multiple nodes accept write operations

## 10. PostgreSQL

**Q168. PostgreSQL is an:**

- a) Graph database
- b) Object-Relational Database Management System (ORDBMS)
- c) Key-value store
- d) Flat-file system

**Answer:** b) Object-Relational Database Management System (ORDBMS)

**Q169. The default port of PostgreSQL is:**

- a) 5432
- b) 3306
- c) 8080
- d) 27017

**Answer:** a) 5432

**Q170. The command-line tool of PostgreSQL is:**

- a) psql
- b) mongosh
- c) sqlplus
- d) mysql

**Answer:** a) psql

**Q171. Which psql command lists all databases?**

- a) \q
- b) \dt
- c) \c
- d) \l

**Answer:** d) \l

**Q172. Which psql command lists the tables in the current database?**

- a) \dt
- b) \c
- c) \q
- d) \l

**Answer:** a) \dt

**Q173. The psql command \c college is used to:**

- a) Create the database college
- b) Connect to the database college
- c) Copy the database college
- d) Close the database college

**Answer:** b) Connect to the database college

**Q174. The correct PostgreSQL hierarchy is:**

- a) Table → Schema → Database → Server
- b) Schema → Server → Database → Table
- c) Server → Database → Schema → Table
- d) Database → Server → Table → Schema

**Answer:** c) Server → Database → Schema → Table

**Q175. The default schema in PostgreSQL is:**

- a) main
- b) public
- c) dbo
- d) default

**Answer:** b) public

**Q176. Which constraint restricts values using a condition such as age >= 18?**

- a) DEFAULT
- b) NOT NULL
- c) CHECK
- d) UNIQUE

**Answer:** c) CHECK

**Q177. The SQL-standard way to create an auto-increment column in PostgreSQL is:**

- a) GENERATED ... AS IDENTITY
- b) SERIAL KEY
- c) AUTO_INCREMENT
- d) INCREMENT BY ROW

**Answer:** a) GENERATED ... AS IDENTITY

**Q178. Which function generates a random UUID (with the pgcrypto extension)?**

- a) uuid()
- b) new_uuid()
- c) gen_random_uuid()
- d) random_id()

**Answer:** c) gen_random_uuid()

**Q179. UUIDs are useful in microservices because they:**

- a) Are always sorted
- b) Are globally unique and can be generated independently by each service
- c) Are smaller than integers
- d) Make queries faster

**Answer:** b) Are globally unique and can be generated independently by each service

**Q180. The RETURNING clause:**

- a) Returns an error message
- b) Returns the rows affected by INSERT, UPDATE or DELETE
- c) Repeats a query in a loop
- d) Returns the table schema

**Answer:** b) Returns the rows affected by INSERT, UPDATE or DELETE

**Q181. ILIKE in PostgreSQL performs:**

- a) Case-insensitive pattern matching
- b) Date comparison
- c) Case-sensitive pattern matching
- d) Numeric comparison

**Answer:** a) Case-insensitive pattern matching

**Q182. COALESCE(NULL, NULL, 'X') returns:**

- a) NULL
- b) 'X'
- c) An error
- d) An empty string

**Answer:** b) 'X'

**Q183. NOW() returns the:**

- a) Current time only
- b) Current date only
- c) Current date and time
- d) Current year only

**Answer:** c) Current date and time

**Q184. NOW() + INTERVAL '7 days' gives:**

- a) 7 hours from now
- b) The date and time 7 days from now
- c) The date 7 days ago
- d) An error

**Answer:** b) The date and time 7 days from now

**Q185. EXTRACT(YEAR FROM order_date) returns the:**

- a) Year part of the date
- b) Formatted date string
- c) Month part of the date
- d) Number of days

**Answer:** a) Year part of the date

**Q186. TO_CHAR() is used to:**

- a) Convert text to an integer
- b) Convert a date or number into a formatted string
- c) Delete characters
- d) Alter a table

**Answer:** b) Convert a date or number into a formatted string

**Q187. A CTE (Common Table Expression) is defined using the keyword:**

- a) TEMP
- b) DEFINE
- c) VIEW
- d) WITH

**Answer:** d) WITH

**Q188. A stored procedure in PostgreSQL is executed using:**

- a) START
- b) EXEC
- c) RUN
- d) CALL

**Answer:** d) CALL

**Q189. The main difference between a function and a procedure is that a function:**

- a) Cannot contain SQL
- b) Returns a value
- c) Must be executed with CALL
- d) Cannot take parameters

**Answer:** b) Returns a value

**Q190. The procedural language used to write PostgreSQL functions is:**

- a) JavaScript
- b) PL/SQL
- c) T-SQL
- d) PL/pgSQL

**Answer:** d) PL/pgSQL

**Q191. A window function differs from GROUP BY because it:**

- a) Cannot use aggregate functions
- b) Collapses rows into groups
- c) Does not collapse rows into one row per group
- d) Requires a HAVING clause

**Answer:** c) Does not collapse rows into one row per group

**Q192. For salaries 100, 90, 90, 80 (descending), the DENSE_RANK() of 80 is:**

- a) 3
- b) 1
- c) 2
- d) 4

**Answer:** a) 3

**Q193. For salaries 100, 90, 90, 80 (descending), the RANK() of 80 is:**

- a) 4
- b) 5
- c) 3
- d) 2

**Answer:** a) 4

**Q194. LAG() returns the value from the:**

- a) First row
- b) Last row
- c) Next row
- d) Previous row

**Answer:** d) Previous row

**Q195. PARTITION BY in a window function:**

- a) Deletes duplicate rows
- b) Creates an index
- c) Creates table partitions on disk
- d) Divides rows into groups for the calculation

**Answer:** d) Divides rows into groups for the calculation

**Q196. Which Node.js package is used to connect to PostgreSQL?**

- a) mysql2
- b) axios
- c) mongoose
- d) pg

**Answer:** d) pg

## 11. Microservices

**Q197. A monolithic application is:**

- a) Made of many independent services
- b) Always serverless
- c) Only a database
- d) Built and deployed as a single unit

**Answer:** d) Built and deployed as a single unit

**Q198. In a microservices architecture, services are usually deployed:**

- a) Together
- b) Never
- c) Only on one server
- d) Independently

**Answer:** d) Independently

**Q199. The recommended data pattern in microservices is:**

- a) No database
- b) Only file storage
- c) Database per service
- d) One shared database for all services

**Answer:** c) Database per service

**Q200. Modules in a monolith usually communicate through:**

- a) HTTP requests
- b) gRPC calls
- c) Message queues
- d) Function calls within the same process

**Answer:** d) Function calls within the same process

**Q201. An advantage of microservices is that:**

- a) Individual services can be scaled independently
- b) Operational complexity is lower
- c) There are no network calls
- d) There is one shared codebase

**Answer:** a) Individual services can be scaled independently

**Q202. RabbitMQ is a:**

- a) Database
- b) Frontend framework
- c) Message broker
- d) Web server

**Answer:** c) Message broker

**Q203. The service that publishes messages to a queue is called the:**

- a) Broker
- b) Producer
- c) Gateway
- d) Consumer

**Answer:** b) Producer

**Q204. The Node.js library used to work with RabbitMQ in the notes is:**

- a) express
- b) axios
- c) kafkajs
- d) amqplib

**Answer:** d) amqplib

**Q205. An API gateway:**

- a) Stores all the data
- b) Acts as a single entry point and routes requests to services
- c) Replaces the message broker
- d) Compiles the code

**Answer:** b) Acts as a single entry point and routes requests to services

**Q206. In the Zomato microservices project, the restaurant service uses:**

- a) PostgreSQL
- b) SQLite
- c) MySQL
- d) MongoDB

**Answer:** d) MongoDB
