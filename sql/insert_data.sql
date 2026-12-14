
USE blog_db;

-- Insert users
INSERT INTO users (username, email, password)
VALUES
('Abhishek', 'abhishek@gmail.com', 'hashed_password_1'),
('Rahul', 'rahul@gmail.com', 'hashed_password_2'),
('Priya', 'priya@gmail.com', 'hashed_password_3');

-- Insert blog posts
INSERT INTO posts (user_id, title, content)
VALUES
(1, 'Introduction to React',
 'React is a JavaScript library for building user interfaces.'),

(2, 'Learning Node.js',
 'Node.js allows JavaScript to run outside the browser.'),

(3, 'Getting Started with MongoDB',
 'MongoDB is a popular NoSQL database.');

-- Insert comments
INSERT INTO comments (post_id, user_id, comment_text)
VALUES
(1, 2, 'Great article!'),
(1, 3, 'Very helpful explanation.'),
(2, 1, 'I am learning Node.js too!'),
(3, 2, 'Thanks for sharing.');
