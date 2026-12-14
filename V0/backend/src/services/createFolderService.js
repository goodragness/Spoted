// the main purpose of this service is to create a folder item in the database.
// so basically this service will work as an sql command for the database.

const db = require("../handingDb/db");

function createFolder(folder) {
    const result = db
        .prepare("INSERT INTO folders (name, desc) VALUES (?, ?)")
        .run(folder.name, folder.desc ?? "");
    const row = db
        .prepare("SELECT * FROM folders WHERE FID = ?")
        .get(result.lastInsertRowid);
    return { id: row.FID, name: row.name, desc: row.desc };
}

module.exports = createFolder;
