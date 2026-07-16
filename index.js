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


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
