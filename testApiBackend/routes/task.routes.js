const express = require("express");
const router = express.Router();

const { getMyTasks } = require("../controller/task.controller");

router.get("/", getMyTasks);

module.exports = router;