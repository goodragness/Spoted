// importing the express framework which will help us to build the route for the server:
const express = require("express");
const router = express.Router();

// importing the controller so that we can call it:
const createAlbumController = require("../controllers/createAlbumController");

router.post("/create", createAlbumController);

module.exports = router;
