const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db.config");
const bookRouter = require("./router/book.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

connectDB();

app.use("/books", bookRouter);

app.listen(PORT, () => {
  console.log("Server ishga tushdi");
});
