// the main purpose of this service is to create an album item in the database.

const db = require("../handingDb/db");

function createAlbum(album) {
    const result = db
        .prepare("INSERT INTO albums (name, desc) VALUES (?, ?)")
        .run(album.name, album.desc ?? "");
    const row = db
        .prepare("SELECT * FROM albums WHERE AID = ?")
        .get(result.lastInsertRowid);
    return { id: row.AID, name: row.name, desc: row.desc };
}

module.exports = createAlbum;
