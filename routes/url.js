const express = require("express");
const router = express.Router();

const { generateNewShortURL } = require("../controller/url");

router.post("/", generateNewShortURL);

module.exports = router;
