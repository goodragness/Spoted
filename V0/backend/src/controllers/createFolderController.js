// importing the service which will be called by this controller:
const createFolder = require("../services/createFolderService");

// the controller:
function createFolderController(req, res) {
    // getting the necessary data from the req's body
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    // if the value is not provided then thrown an error
    if (!name) {
        return res.status(400).json({ error: "Folder name is required" });
    }
    // if the value is provided then try calling the service and return a success response
    try {
        // calling createFolder buy passing the appripriate arguments to it
        const folder = createFolder({ name, desc: req.body.desc });
        // after calling the service and storing the response in the folder constant '
        // throwing the success response.,
        return res.status(201).json(folder);
    //     if the service throws an error then catching the error and printing it in the console.
    } catch (err) {
        console.error("Failed to create folder:", err);
        //  returnign status 500 representing an error is being thrown.
        return res.status(500).json({ error: "Failed to create folder" });
    }
}

module.exports = createFolderController;
