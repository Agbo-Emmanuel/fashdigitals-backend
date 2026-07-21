const express = require("express");
const router = express.Router();
const { handleContact } = require("../controllers/userController");

router.post("/contact", handleContact);

module.exports = router;
