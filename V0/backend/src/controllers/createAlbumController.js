// importing the service which will be called by this controller:
const createAlbum = require("../services/createAlbumService");

// the purpose of controller is to get the request from route,
// extract the data from the request, check for any error,
// and then call the right service:
function createAlbumController(req, res) {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    // if name is not provided then throw an error:
    if (!name) {
        return res.status(400).json({ error: "Album name is required" });
    }
    // if the name is provided then donot throw an error and try calling a service:
    // call teh createAlbum service
    try {
        const album = createAlbum({ name, desc: req.body.desc });
        // after calling it and storing the response in album,
        // return the output with the status of 201.
        return res.status(201).json(album);
    }
    // if that doesn't work out then throw the error err.
    catch (err) {
        console.error("Failed to create album:", err);
        return res.status(500).json({ error: "Failed to create album" });
    }
}

module.exports = createAlbumController;
