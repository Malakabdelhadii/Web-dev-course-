
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// In-memory storage
const posts = [];

// 1. CREATE a new post
app.post("/posts", (req, res) => {
  const post = {
    title: req.body["title"],
    content: req.body["content"],
    comments: []
  };

  console.log(`Adding this new post ${JSON.stringify(post)}`);

  posts.push(post);

  console.log(`Posts: ${JSON.stringify(posts)}`);

  res.status(201);
  res.end();
});

// 2. READ all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// 3. READ one post by ID
app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts[id];

  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.json(post);
});

// 4. UPDATE a post
app.put("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (!posts[id]) {
    return res.status(404).send("Post not found");
  }

  posts[id].title = req.body["title"] || posts[id].title;
  posts[id].content = req.body["content"] || posts[id].content;

  console.log(`Updated post: ${JSON.stringify(posts[id])}`);

  res.json(posts[id]);
});

// 5. DELETE a post
app.delete("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (!posts[id]) {
    return res.status(404).send("Post not found");
  }

  const deletedPost = posts.splice(id, 1);

  console.log(`Deleted post: ${JSON.stringify(deletedPost[0])}`);

  res.send("Post deleted");
});

// 6. READ comments of a post
app.get("/posts/:id/comments", (req, res) => {
  const id = parseInt(req.params.id);

  if (!posts[id]) {
    return res.status(404).send("Post not found");
  }

  res.json(posts[id].comments);
});

// 7. create a comment
app.post("/posts/:id/comments", (req, res) => {
  const id = parseInt(req.params.id);

  if (!posts[id]) {
    return res.status(404).send("Post not found");
  }

  const comment = {
    comment: req.body["comment"]
  };

  posts[id].comments.push(comment);

  console.log(`Added comment: ${JSON.stringify(comment)}`);

  res.status(201).json(comment);
});

// Start server
if (require.main === module) {
  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
}

module.exports = app;
