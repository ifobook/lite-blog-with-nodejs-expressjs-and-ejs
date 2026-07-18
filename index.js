import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

let posts = [];

app.get("/", (req, res) => {
  res.render("index.ejs", { posts: posts });
});

app.get("/home", (req, res) => {
  res.redirect("index.ejs");
});

app.get("/create", (req, res) => {
  res.render("create.ejs");
});

app.post("/createPost", (req, res) => {
  let post = {
    id: crypto.randomUUID(),
    title: req.body["title"],
    slug: req.body["slug"],
    category: req.body["category"],
    author: req.body["author"],
    excerpt: req.body["excerpt"],
    content: req.body["content"],
  };
  posts.push(post);
  res.redirect("/");
});


app.post("/delete", (req, res) => {
  const id = req.body["id"];
  posts = posts.filter((post) => post.id !== id);
  res.redirect("/");
});

app.get("/edit", (req, res) => {
  const postId = req.query.id;
  const postEdit = posts.find((post) => post.id === postId);

  if (!postEdit) {
    res.status(404).send("Post not found")
  }
  res.render("edit.ejs", {post: postEdit})
});

app.post("/editPost/:id", (req, res)=>{
  const {content, title} = req.body;
  const {id} = req.params;
  const getPost = posts.find(post=>post.id === id);
  if (!getPost) {
    res.status(404).send("Post not found")
  }

  getPost.content = content;
  getPost.title = title;
  res.redirect("/");
});

app.get("/read", (req, res)=>{
  const id = req.query.id;
  const post = posts.find(post=>post.id === id);
  if (!post) {
    res.status(404).send("Post not found");
  }
  console.log(post);
  res.render("read.ejs", {post: post});
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
