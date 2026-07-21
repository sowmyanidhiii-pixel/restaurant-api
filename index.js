const express = require("express");
const app = express();
const restaurantRouter = require("./Routes/restaurantRoute");
app.use(express.json());

app.use((req, res, next) => {
  const now = new Date();
  req.requestTimeOfHit = now.toLocaleString();
  next();
});

app.use("/api/v1/restaurants", restaurantRouter);

module.exports = app;