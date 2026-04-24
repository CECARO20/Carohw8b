// Load the Express package as a module
const express = require("express");
const multer = require("multer");

// Access the exported service
const app = express();
const upload = multer();

// Middleware
app.use(express.static("public"));
app.use(express.static("css"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Home page route
app.get("/", (req, res) => {
  res.sendFile(`${__dirname}/views/index.html`);
});

// Exercise 1 - GET route to display the form
app.get("/ex1", (req, res) => {
  res.sendFile(`${__dirname}/views/ex1.html`);
});

// Exercise 1 - POST route to process the form
app.post("/ex1", upload.array(), (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  res.send(`${name}, Thank you for your order. We will keep you posted on delivery status at ${email}`);
});

// Exercise 2 - GET route to display the page
app.get("/ex2", (req, res) => {
  res.sendFile(`${__dirname}/views/ex2.html`);
});

// Exercise 2 - POST route to handle JSON data
app.post("/api/countries", (req, res) => {
  const traveler = req.body;
  const name = traveler.name;
  const countryCount = traveler.countries.length;
  res.send(`Your name is ${name} and you visited ${countryCount} countries. Keep traveling!`);
});

// Exercise 3 - Articles array
const articles = [
  { id: 1, title: "First article", content: "Hello World!" },
  { id: 2, title: "Lorem ipsum", content: "Lorem ipsum dolor sit amet." },
  { id: 3, title: "Third article", content: "Another article here." },
  { id: 4, title: "Fourth article", content: "Yet another article." }
];

// Exercise 3 - GET route to display the page
app.get("/ex3", (req, res) => {
  res.sendFile(`${__dirname}/views/ex3.html`);
});

// Exercise 3 - POST route to add a new article
app.post("/articles", upload.array(), (req, res) => {
  const title = req.body.title;
  const content = req.body.content;
  const maxId = Math.max(...articles.map(a => a.id));
  const newArticle = { id: maxId + 1, title: title, content: content };
  articles.push(newArticle);
  res.send(`New article added successfully with title "${title}" and ID ${newArticle.id}!`);
});

// Start listening - ALWAYS LAST
const listener = app.listen(process.env.PORT || 3000, () => {
  console.log(`Your app is listening on port ${listener.address().port}`);
});