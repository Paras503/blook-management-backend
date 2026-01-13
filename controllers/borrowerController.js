const Borrower = require("../models/Borrower");


const createBorrower = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name || !email)
      return res.status(400).json({ message: "Missing fields" });

    const borrower = await Borrower.create(req.body);
    res.status(201).json(borrower);
  } catch (e) {
    if (e.code === 11000)
      return res.status(400).json({ message: "Duplicate email" });
    next(e);
  }
};


const getAllBorrowers = async (req, res, next) => {
  try {
    const borrowers = await Borrower.find();
    res.json(borrowers);
  } catch (e) {
    next(e);
  }
};


module.exports = {
  createBorrower,
  getAllBorrowers
};
