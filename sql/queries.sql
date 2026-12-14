1. Display all users
SELECT * FROM users;


2. Display all blog posts
SELECT * FROM posts;


3. Display posts with their authors (INNER JOIN)
SELECT
    posts.post_id,
    posts.title,
    users.username AS author
FROM posts
INNER JOIN users
ON posts.user_id = users.user_id;


4. Display comments with usernames
SELECT
    comments.comment_text,
    users.username
FROM comments
INNER JOIN users
ON comments.user_id = users.user_id;


5. Display posts with their comments (LEFT JOIN)
SELECT
    posts.title,
    comments.comment_text
FROM posts
LEFT JOIN comments
ON posts.post_id = comments.post_id;


6. Count comments on every post
SELECT
    posts.title,
    COUNT(comments.comment_id) AS total_comments
FROM posts
LEFT JOIN comments
ON posts.post_id = comments.post_id
GROUP BY posts.post_id, posts.title;


7. Update a post
UPDATE posts
SET title = 'React Tutorial for Beginners'
WHERE post_id = 1;


8. Delete a comment
DELETE FROM comments
WHERE comment_id = 4;