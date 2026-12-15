// importing the module express which will be used to build the ser evr app

const express = require("express");
const cors = require("cors");

//importing routes which will added to the app.
const createAlbumRoute = require("./src/routes/createAlbumRoute.js");
const createFolderRoute = require("./src/routes/createFolderRoute.js");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/albums", createAlbumRoute);
app.use("/api/folders", createFolderRoute);

// if something goes wrong.
// if the data or any req sent by the frontend doesn't match the sandard or isn't required then:
app.use((err , req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({error: "Something went wrong"});
});

app.listen(4000, ()=>{
    console.log("Server running on port 4000");
})