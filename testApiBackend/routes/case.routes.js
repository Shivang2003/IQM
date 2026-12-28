const express = require("express");
const router = express.Router();

const {
  getCases,
  getAssignees,
} = require("../controller/case.controller");

router.get("/assignees", getAssignees);
router.post("/search", getCases);

module.exports = router;