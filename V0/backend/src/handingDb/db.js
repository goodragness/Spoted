const path = require("path");
const Database = require("better-sqlite3");

const db = new Database(path.join(__dirname, "..", "..", "..", "database", "data", "Spoted.sqlite"));

// SQLite ignores foreign keys (REFERENCES ...) unless this is switched on
db.pragma("foreign_keys = ON");

db.exec(
    `
    CREATE TABLE  IF NOT EXISTS folders(
        FID INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        desc TEXT NOT NULL
    )
    `
);

// CREATING THE ABUM TABLE:
db.exec(`
    CREATE TABLE IF NOT EXISTS albums(
        AID INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        desc TEXT NOT NULL
    )
`);

// CREATING THE COMMON TABLE DEFINING HTE MANY TO MANY RELATIONSHIP BEWEEN ALBUM AND FOLDERS:
db.exec(`
    CREATE TABLE IF NOT EXISTS folder_album(
        FID     INTEGER NOT NULL REFERENCES folders(FID) ON DELETE CASCADE,
        AID INTEGER NOT NULL REFERENCES albums(AID)  ON DELETE CASCADE,
        PRIMARY KEY (FID, AID)
    )
`)


//exporting the file so that other parts of the web app can use it:
module.exports = db;