const mongoose = require("mongoose")

const BorrowerSchema = new mongoose.Schema(
    {
        
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            unique: true,
            required: true
        }
       
    },
    {
        timestamp: true
    }

);

module.exports = mongoose.model("Borrower", BorrowerSchema)