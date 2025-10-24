// this router file will handle requests for /movies - these routes work with
// movie resources
const express = require("express");
const movieRouter = express.Router();

// handles localhost:3000/movies
movieRouter.get("/", (req, res) => {
  res.send("here are some movies");
});

// handles localhost:3000/movies/:id
movieRouter.get("/:id", (req, res) => {});

movieRouter.post("/", (req, res) => {
  console.log(req.body);
  res.send(req.body);
});

module.exports = movieRouter;
