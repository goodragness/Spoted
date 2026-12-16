# Python version of src/services/createAlbumService.js
# The main purpose of this service is to create an album item in the database.

import sqlite3


def create_album(db: sqlite3.Connection, name: str, desc: str | None) -> dict:
    # `with db:` starts a transaction: it COMMITS if the block finishes,
    # and ROLLS BACK if an error happens inside it.
    # (better-sqlite3 committed every statement automatically; Python's sqlite3
    # does not, so without this the insert would be thrown away.)
    with db:
        cursor = db.execute(
            "INSERT INTO albums (name, desc) VALUES (?, ?)",
            # `desc ?? ""` in JS  ->  "" when desc is missing/None
            (name, desc if desc is not None else ""),
        )

    row = db.execute(
        "SELECT * FROM albums WHERE AID = ?",
        (cursor.lastrowid,),
    ).fetchone()

    return {"id": row["AID"], "name": row["name"], "desc": row["desc"]}
