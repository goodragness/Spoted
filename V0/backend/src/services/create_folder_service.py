# Python version of src/services/createFolderService.js
# The main purpose of this service is to create a folder item in the database,
# so basically this service works as an SQL command for the database.

import sqlite3


def create_folder(db: sqlite3.Connection, name: str, desc: str | None) -> dict:
    # `with db:` commits on success and rolls back on error
    # (see create_album_service.py for why this is needed).
    with db:
        cursor = db.execute(
            "INSERT INTO folders (name, desc) VALUES (?, ?)",
            (name, desc if desc is not None else ""),
        )

    row = db.execute(
        "SELECT * FROM folders WHERE FID = ?",
        (cursor.lastrowid,),
    ).fetchone()

    return {"id": row["FID"], "name": row["name"], "desc": row["desc"]}
