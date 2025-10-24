const express = require("express");
const reviewRouter = express.Router();

reviewRouter.get("/", (req, res) => {
  res.send("here are some reviews");
});

reviewRouter.post("/", (req, res) => {
  console.log(req.body);
  res.send(req.body);
});

module.exports = reviewRouter;
