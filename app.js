// here, we create the express app and we export it
const express = require("express");

const app = express();

app.use(express.json());

app.use("/movies", require("./routes/movieRoutes"));
app.use("/reviews", require("./routes/reviewRouter"));
app.use("/tickets", require("./routes/ticketRouter"));
app.get("/", (req, res) => {
  res.send("Health check passed!");
});

module.exports = app;
