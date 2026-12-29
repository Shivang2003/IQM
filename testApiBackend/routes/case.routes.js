const express = require("express");
const router = express.Router();

const {
  getCases,
  getAssignees,
  getCaseById,
  getCaseStages,
  getCaseMessages
} = require("../controller/case.controller");

router.get("/assignees", getAssignees);
router.post("/search", getCases);
router.get("/:caseId", getCaseById);
router.get("/:caseId/stages", getCaseStages);
router.get("/:caseId/messages", getCaseMessages);

module.exports = router;