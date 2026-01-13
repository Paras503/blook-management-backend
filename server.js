const express = require("express")
const mongoose = require("mongoose")
const dotenv = require("dotenv");
const connectDB = require("./config/connectDB");

dotenv.config();

connectDB();

const app = express()
app.use(express.json());

app.use("/books", require("./routes/bookRoutes"));
app.use("/borrowers", require("./routes/borrowerRoutes"));
app.use("/api/issues", require("./routes/issueRoutes"));
app.use(require("./middlewares/errorHandler"));


app.get("/", (req, res) => {
    res.send("Hello")
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`App running on http://localhost:${PORT}`)
} )