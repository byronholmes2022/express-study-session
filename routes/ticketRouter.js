const express = require("express");

const ticketRouter = express.Router();

ticketRouter.get("/", (req, res) => {
  res.send("here are some tickets");
});

ticketRouter.post("/", (req, res) => {
  console.log(req.body);
  res.send(req.body);
});

module.exports = ticketRouter;
