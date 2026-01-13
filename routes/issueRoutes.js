const router = require("express").Router();
const issueController = require("../controllers/issueController");

router.post("/issue", issueController.issueBook);

router.post("/return", issueController.returnBook);

module.exports = router;
