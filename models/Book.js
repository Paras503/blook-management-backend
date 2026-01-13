const mongoose = require("mongoose")

const BookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        author: {
            type: String,
            required: true
        },
        isbn: {
            type: String,
            unique: true,
            required: true
        },
        copies: {
            type: Number,
            default: 1
        },
        availableCopies: {
            type: Number,
            default: 1
        }
    },
    {
        timestamp: true
    }

);

module.exports = mongoose.model("Book", BookSchema)