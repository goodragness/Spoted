const express = require("express");
const router = express.Router();

const createFolderController = require("../controllers/createFolderController");

router.post("/create", createFolderController);

module.exports = router;
