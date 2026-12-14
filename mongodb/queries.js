
// 1. Display all users
db.users.find();

// 2. Display all posts
db.posts.find();

// 3. Find a post by title
db.posts.findOne({
  title: "Introduction to React"
});

// 4. Find posts created by a particular user
db.posts.find({
  user_id: 1
});

// 5. Find comments of a particular post
db.comments.find({
  post_id: 101
});

// 6. Update a post
db.posts.updateOne(
  { _id: 101 },
  {
    $set: {
      title: "React Tutorial for Beginners"
    }
  }
);

// 7. Update a comment
db.comments.updateOne(
  { _id: 201 },
  {
    $set: {
      comment_text: "Excellent article!"
    }
  }
);

// 8. Delete a comment
db.comments.deleteOne({
  _id: 204
});

// 9. Count total posts
db.posts.countDocuments();

// 10. Count comments on a particular post
db.comments.countDocuments({
  post_id: 101
});

// 11. Sort posts by title
db.posts.find().sort({
  title: 1
});

// 12. Limit posts
db.posts.find().limit(2);
