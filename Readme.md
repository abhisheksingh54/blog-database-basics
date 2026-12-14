# Blog Database Basics

## Project Overview

This project focuses on designing and implementing a database for a Blog Application using MySQL and MongoDB. It demonstrates database schema design, relationships, CRUD operations, SQL queries, and MongoDB queries.

## Objectives

- Design a relational database schema for a blog application.
- Understand primary keys and foreign keys.
- Create relationships between users, posts, and comments.
- Practice SQL queries and JOIN operations.
- Perform CRUD operations using MongoDB.
- Understand MongoDB aggregation using `$lookup`.

## Technologies Used

- MySQL
- MongoDB
- SQL
- MongoDB Query Language
- MongoDB Compass
- MySQL Workbench

## Database Schema

The project contains three main entities:

### 1. Users
Stores information about registered users.

| Column | Data Type | Description |
|---|---|---|
| user_id | INT | Primary Key |
| username | VARCHAR(100) | User name |
| email | VARCHAR(150) | Email address |
| password | VARCHAR(255) | Password hash |
| created_at | TIMESTAMP | Account creation date |

### 2. Posts
Stores blog posts created by users.

| Column | Data Type | Description |
|---|---|---|
| post_id | INT | Primary Key |
| user_id | INT | Foreign Key |
| title | VARCHAR(200) | Post title |
| content | TEXT | Post content |
| created_at | TIMESTAMP | Creation date |

### 3. Comments
Stores comments written by users on blog posts.

| Column | Data Type | Description |
|---|---|---|
| comment_id | INT | Primary Key |
| post_id | INT | Foreign Key |
| user_id | INT | Foreign Key |
| comment_text | TEXT | Comment content |
| created_at | TIMESTAMP | Comment date |

## Entity Relationships

- One user can create multiple posts.
- One user can write multiple comments.
- One post can contain multiple comments.

Refer to the ER diagram in the `schema/` folder.

## Project Structure

```text
blog-database-basics/
│
├── README.md
│
├── schema/
│   └── blog_erd.png
│
├── sql/
│   ├── create_tables.sql
│   ├── insert_data.sql
│   └── queries.sql
│
└── mongodb/
    ├── insert_data.js
    └── queries.js
```

## SQL Implementation

The MySQL implementation includes:

- Database and table creation.
- Primary and foreign key constraints.
- Inserting sample records.
- SELECT, UPDATE and DELETE operations.
- INNER JOIN and LEFT JOIN.
- Aggregate functions such as COUNT().

## MongoDB Implementation

The MongoDB implementation includes:

- Creating collections.
- Inserting documents.
- Finding documents using `find()` and `findOne()`.
- Updating documents using `updateOne()`.
- Deleting documents using `deleteOne()`.
- Sorting and limiting results.
- Counting documents.
- Combining collections using `$lookup`.

## Key Learning Outcomes

- Understanding relational database concepts.
- Designing database schemas and ER diagrams.
- Working with primary keys and foreign keys.
- Writing SQL queries and JOIN operations.
- Understanding NoSQL database concepts.
- Performing CRUD operations in MongoDB.
- Understanding relationships between MongoDB collections.

## Author

Abhishek

## Project Type

Mini Project – Database Basics