# DBMS & Microservices MCQs

### 1. A Common Table Expression (CTE) is defined using:

- a) WITH
- b) HAVING
- c) DECLARE
- d) DEFINE

### 2. Which function joins two or more strings?

- a) SUBSTRING
- b) TRIM
- c) LENGTH
- d) CONCAT

### 3. Which Node.js package is commonly used to connect to PostgreSQL?

- a) mongoose
- b) express
- c) nodemon
- d) pg

### 4. Which keyword removes duplicate rows from a query result?

- a) UNIQUE
- b) REMOVE
- c) DISTINCT
- d) LIMIT

### 5. Which window function gives tied rows the same rank without leaving gaps?

- a) ROW_NUMBER()
- b) RANK()
- c) DENSE_RANK()
- d) NTILE()

### 6. Which practice helps prevent SQL injection in a Node.js application?

- a) Parameterized queries
- b) String concatenation
- c) Disabling indexes
- d) Using SELECT *

### 7. Which of the following is a DCL command?

- a) INSERT
- b) GRANT
- c) COMMIT
- d) TRUNCATE

### 8. The default port number of PostgreSQL is:

- a) 5432
- b) 3306
- c) 27017
- d) 8080

### 9. Which PostgreSQL type is used for an auto-incrementing integer column?

- a) INTEGER
- b) UUID
- c) SERIAL
- d) NUMERIC

### 10. Microservices should interact with each other mainly through:

- a) Direct access to each other's tables
- b) Well-defined APIs or messages
- c) Shared global variables
- d) Manual file copying

### 11. Which PostgreSQL command displays a query's execution plan?

- a) SHOW PLAN
- b) EXPLAIN
- c) DESCRIBE
- d) TRACE

### 12. Adding more servers to handle increased load is called:

- a) Vertical scaling
- b) Horizontal scaling
- c) Normalization
- d) Indexing

### 13. The Isolation property of ACID ensures that:

- a) Data is stored permanently
- b) Concurrent transactions do not interfere with each other
- c) A transaction is all-or-nothing
- d) Data follows all constraints

### 14. The default index type in PostgreSQL is:

- a) Hash
- b) GIN
- c) B-tree
- d) BRIN

### 15. In an ER diagram, a weak entity is represented by:

- a) A single rectangle
- b) A double rectangle
- c) A diamond
- d) An oval

### 16. Which join returns all rows from the left table and matching rows from the right table?

- a) LEFT JOIN
- b) INNER JOIN
- c) RIGHT JOIN
- d) CROSS JOIN

### 17. In a three-tier architecture, the middle tier is the:

- a) Presentation layer
- b) Database server
- c) Application server
- d) Client browser

### 18. A monolithic application is:

- a) Many independent services
- b) A single deployable unit
- c) A type of database
- d) A message broker

### 19. Removing partial dependencies from a relation gives:

- a) 1NF
- b) 2NF
- c) 3NF
- d) BCNF

### 20. A key advantage of microservices is that:

- a) There is no network communication
- b) All modules share one codebase
- c) Services can be deployed and scaled independently
- d) Testing is never required

### 21. Which partitioning method is most suitable for splitting data by date periods?

- a) Hash
- b) List
- c) Range
- d) Vertical

### 22. In Two-Phase Locking, the first phase is the:

- a) Shrinking phase
- b) Commit phase
- c) Validation phase
- d) Growing phase

### 23. The first step in query processing is:

- a) Parsing
- b) Execution
- c) Optimization
- d) Returning results

### 24. Which set operator combines two query results and keeps duplicates?

- a) UNION
- b) UNION ALL
- c) INTERSECT
- d) EXCEPT

### 25. Reading the uncommitted data of another transaction is called a:

- a) Phantom read
- b) Non-repeatable read
- c) Dirty read
- d) Lost update

### 26. Which of the following is a DML command?

- a) CREATE
- b) UPDATE
- c) DROP
- d) ALTER

### 27. Adding an index to a table generally:

- a) Speeds up both reads and writes
- b) Speeds up reads but adds overhead to writes
- c) Reduces storage used
- d) Removes duplicate rows

### 28. The ability to change the conceptual schema without changing application programs is called:

- a) Logical data independence
- b) Physical data independence
- c) Data redundancy
- d) Data integrity

### 29. The Durability property of ACID ensures that:

- a) Transactions run one at a time
- b) Partial changes are saved
- c) Committed data survives system failures
- d) Data is never duplicated

### 30. Which constraint ensures that column values satisfy a given condition?

- a) UNIQUE
- b) CHECK
- c) DEFAULT
- d) NOT NULL

### 31. Sharding is best described as:

- a) Vertical scaling of one server
- b) Horizontal partitioning of data across multiple servers
- c) Compressing tables
- d) Taking backups

### 32. Which PostgreSQL data type stores JSON in a binary, indexable form?

- a) JSON
- b) TEXT
- c) JSONB
- d) XML

### 33. The main purpose of database clustering is:

- a) Reducing the number of columns
- b) High availability and scalability
- c) Removing indexes
- d) Encrypting data

### 34. Which PostgreSQL command reclaims space held by dead tuples?

- a) CLUSTER
- b) VACUUM
- c) TRUNCATE
- d) DROP

### 35. Which technique helps a database ensure atomicity and durability?

- a) Normalization
- b) Denormalization
- c) Hashing
- d) Write-Ahead Logging

### 36. A relation is in First Normal Form (1NF) when:

- a) It has no partial dependency
- b) All attributes hold atomic values
- c) It has no transitive dependency
- d) Every determinant is a candidate key

### 37. Which normal form requires every determinant to be a candidate key?

- a) 2NF
- b) BCNF
- c) 1NF
- d) 3NF

### 38. Which command makes the changes of a transaction permanent?

- a) ROLLBACK
- b) SAVEPOINT
- c) COMMIT
- d) SET

### 39. A minimal super key is called a:

- a) Foreign key
- b) Composite key
- c) Surrogate key
- d) Candidate key

### 40. Which of the following is an advantage of a DBMS over a file system?

- a) Increased data redundancy
- b) Reduced data redundancy
- c) No concurrent access
- d) No security

### 41. A subquery that refers to a column of the outer query is called a:

- a) Scalar subquery
- b) Nested view
- c) Correlated subquery
- d) Independent subquery

### 42. The recommended data pattern in microservices is:

- a) One shared database for all services
- b) Database per service
- c) No database
- d) Only file storage

### 43. A consumer acknowledgement in RabbitMQ:

- a) Confirms the message was processed
- b) Creates a new queue
- c) Encrypts the message
- d) Restarts the broker

### 44. An M:N relationship is converted into tables by:

- a) Adding a foreign key to only one entity
- b) Merging both entities into one table
- c) Creating a junction table with both keys
- d) Ignoring the relationship

### 45. PostgreSQL is best classified as a(n):

- a) Object-relational database
- b) Key-value store
- c) Graph database
- d) Flat-file system

### 46. Which clause is used to filter groups after aggregation?

- a) WHERE
- b) HAVING
- c) GROUP BY
- d) ORDER BY

### 47. Which PostgreSQL index type is best suited for full-text search and JSONB data?

- a) B-tree
- b) GIN
- c) Hash
- d) BRIN

### 48. The Saga pattern is used in microservices to manage:

- a) UI rendering
- b) Distributed transactions
- c) Caching only
- d) Compilation

### 49. A deadlock occurs when:

- a) Transactions wait for each other's locks
- b) A query has a syntax error
- c) A table has no index
- d) A transaction commits early

### 50. A relation is in 3NF when it is in 2NF and:

- a) Has no transitive dependency
- b) Has no atomic values
- c) Has no primary key
- d) Has no foreign key

### 51. In RabbitMQ, a producer normally publishes messages to:

- a) A consumer
- b) A table
- c) An API gateway
- d) An exchange

### 52. Read replicas are mainly used to:

- a) Encrypt data
- b) Reduce table columns
- c) Replace backups
- d) Distribute read traffic

### 53. Which function returns the current date and time in PostgreSQL?

- a) TODAY()
- b) GETDATE()
- c) SYSDATE()
- d) NOW()

### 54. PostgreSQL handles concurrent reads and writes without heavy read locking using:

- a) MVCC
- b) Only table-level locks
- c) Single-user mode
- d) Cooperative threads

### 55. The role of an API gateway in microservices is to:

- a) Store data
- b) Act as a single entry point and route requests to services
- c) Compile code
- d) Replace all databases

### 56. A multivalued attribute in an ER diagram is represented by:

- a) A dashed oval
- b) A double oval
- c) A rectangle
- d) A diamond

### 57. Which of the following is asynchronous communication between microservices?

- a) REST call
- b) gRPC call
- c) Message broker (e.g., Kafka)
- d) HTTP GET

### 58. In PostgreSQL, a stored procedure is invoked using:

- a) SELECT
- b) CALL
- c) RUN
- d) OPEN

### 59. Which key is used to enforce referential integrity?

- a) Foreign key
- b) Primary key
- c) Unique key
- d) Super key

### 60. A view in SQL is:

- a) A physical copy of a table
- b) A type of index
- c) A backup file
- d) A virtual table based on a query

## Answer Key

<details>
<summary>Show answers</summary>

| Q | Ans | Q | Ans | Q | Ans | Q | Ans |
|---|---|---|---|---|---|---|---|
| 1 | a | 16 | a | 31 | b | 46 | b |
| 2 | d | 17 | c | 32 | c | 47 | b |
| 3 | d | 18 | b | 33 | b | 48 | b |
| 4 | c | 19 | b | 34 | b | 49 | a |
| 5 | c | 20 | c | 35 | d | 50 | a |
| 6 | a | 21 | c | 36 | b | 51 | d |
| 7 | b | 22 | d | 37 | b | 52 | d |
| 8 | a | 23 | a | 38 | c | 53 | d |
| 9 | c | 24 | b | 39 | d | 54 | a |
| 10 | b | 25 | c | 40 | b | 55 | b |
| 11 | b | 26 | b | 41 | c | 56 | b |
| 12 | b | 27 | b | 42 | b | 57 | c |
| 13 | b | 28 | a | 43 | a | 58 | b |
| 14 | c | 29 | c | 44 | c | 59 | a |
| 15 | b | 30 | b | 45 | a | 60 | d |

</details>