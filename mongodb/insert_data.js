
// Select database
use("blog_db");

// Insert Users
db.users.insertMany([
  {
    _id: 1,
    username: "Abhishek",
    email: "abhishek@gmail.com"
  },
  {
    _id: 2,
    username: "Rahul",
    email: "rahul@gmail.com"
  },
  {
    _id: 3,
    username: "Priya",
    email: "priya@gmail.com"
  }
]);

// Insert Posts
db.posts.insertMany([
  {
    _id: 101,
    user_id: 1,
    title: "Introduction to React",
    content: "React is a JavaScript library."
  },
  {
    _id: 102,
    user_id: 2,
    title: "Learning Node.js",
    content: "Node.js is a JavaScript runtime."
  },
  {
    _id: 103,
    user_id: 3,
    title: "Getting Started with MongoDB",
    content: "MongoDB is a NoSQL database."
  }
]);

// Insert Comments
db.comments.insertMany([
  {
    _id: 201,
    post_id: 101,
    user_id: 2,
    comment_text: "Great article!"
  },
  {
    _id: 202,
    post_id: 101,
    user_id: 3,
    comment_text: "Very helpful explanation."
  },
  {
    _id: 203,
    post_id: 102,
    user_id: 1,
    comment_text: "I am learning Node.js too!"
  },
  {
    _id: 204,
    post_id: 103,
    user_id: 2,
    comment_text: "Thanks for sharing."
  }
]);
