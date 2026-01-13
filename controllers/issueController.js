const Book = require("../models/Book");
const Borrower = require("../models/Borrower");
const Issue = require("../models/IssueRecord");

// Issue a book
const issueBook = async (req, res, next) => {
  try {
    const { borrowerId, bookId } = req.body;
    if (!borrowerId || !bookId)
      return res.status(400).json({ message: "Missing fields" });

    const borrower = await Borrower.findById(borrowerId);
    if (!borrower) return res.status(404).json({ message: "Borrower not found" });

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (book.availableCopies <= 0)
      return res.status(400).json({ message: "No available copies" });

    book.availableCopies -= 1;
    await book.save();

    const record = await Issue.create({ borrower: borrowerId, book: bookId });
    res.status(201).json(record);
  } catch (e) {
    next(e);
  }
};

// Return a book
const returnBook = async (req, res, next) => {
  try {
    const { borrowerId, bookId } = req.body;

    const record = await Issue.findOne({
      borrower: borrowerId,
      book: bookId,
      returnDate: null
    });

    if (!record)
      return res.status(400).json({ message: "No active issue record" });

    const book = await Book.findById(bookId);
    book.availableCopies += 1;
    await book.save();

    record.returnDate = new Date();
    await record.save();

    res.json(record);
  } catch (e) {
    next(e);
  }
};

module.exports = {
  issueBook,
  returnBook
};
