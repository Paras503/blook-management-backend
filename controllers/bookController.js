const Book = require("../models/Book");


const createBook = async (req, res, next) => {
  try {
    const { title, author, isbn } = req.body;
    if (!title || !author || !isbn)
      return res.status(400).json({ message: "Missing fields" });

    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (e) {
    if (e.code === 11000)
      return res.status(400).json({ message: "Duplicate ISBN" });
    next(e);
  }
};


const getAllBooks = async (req, res, next) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (e) {
    next(e);
  }
};


const getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (e) {
    next(e);
  }
};


const updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (e) {
    next(e);
  }
};


const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.status(204).end();
  } catch (e) {
    next(e);
  }
};


module.exports = {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook
};
