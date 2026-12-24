const express = require("express");
const router = express.Router();

const { getCases } = require("../controller/case.controller");

router.post("/search", getCases);

module.exports = router;