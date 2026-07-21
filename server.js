const app = require("./index");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config({ path: "./.config.env" });

mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    console.log("DB connection successful");
  })
  .catch((err) => {
    console.log("DB connection failed", err);
  });

app.listen(process.env.PORT_NO, () => {
  console.log("Server is running on port no ", process.env.PORT_NO);
});