const mongoose = require("mongoose")

const issueRecordSchema = new mongoose.Schema({
    book: {
        type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true
    },
    borrower: {
        type: mongoose.Schema.Types.ObjectId, ref: "Borrower", required: true
    },
    issueDate: {
        type: Date, default: Date.now
    },
    returnDate: {
        type: Date
    },
},
    {
        timestamp: true
    }
);

module.exports = mongoose.model("IssueRecord", issueRecordSchema)