const { Router } = require("express");
const {
  getAllBooks,
  getOneBook,
  addBook,
  updateBook,
  deleteBook,
} = require("../controller/book.controller");

const bookRouter = Router();

bookRouter.get("/", getAllBooks);
bookRouter.get("/:id", getOneBook);
bookRouter.post("/", addBook);
bookRouter.put("/:id", updateBook);
bookRouter.delete("/:id", deleteBook);

module.exports = bookRouter;
