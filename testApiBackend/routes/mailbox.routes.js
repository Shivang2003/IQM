const express = require("express");
const router = express.Router();

const { getMyMailboxes } = require("../controller/mailbox.controller");

router.get("/", getMyMailboxes);

module.exports = router;