# Python version of src/handingDb/db.js
#
# Differences from the Node version, and why:
# - better-sqlite3 kept ONE connection open for the whole app. That is safe in Node
#   because Node runs on a single thread. FastAPI runs normal `def` endpoints on a
#   pool of threads, so instead every request opens its own connection (get_db)
#   and closes it when the request is finished. Opening a SQLite connection is
#   very cheap.
# - The tables are created once when the server starts (init_db, called from
#   main.py), instead of when the file is first imported.

import os
import sqlite3
from pathlib import Path

# Same file as before: V0/database/data/Spoted.sqlite
# (V0/backend/src/handingDb/db.py -> parents[3] is the V0 folder,
#  just like path.join(__dirname, "..", "..", "..", "database", ...) in db.js)
DEFAULT_DB_PATH = Path(__file__).resolve().parents[3] / "database" / "data" / "Spoted.sqlite"

# Lets you point the app at another database file without editing code,
# e.g.  SPOTED_DB_PATH=/some/other/file.sqlite uvicorn main:app --port 4000
DB_PATH = Path(os.environ.get("SPOTED_DB_PATH", DEFAULT_DB_PATH))


def connect() -> sqlite3.Connection:
    # check_same_thread=False: FastAPI may open the connection (in get_db) on one
    # worker thread and run the endpoint on another. That is safe here because
    # each request gets its OWN connection and uses it one step at a time;
    # we never share one connection between two requests.
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    # Lets us read columns by name: row["name"] instead of row[1].
    conn.row_factory = sqlite3.Row
    # SQLite ignores foreign keys (REFERENCES ...) unless this is switched on.
    # It has to be switched on for EVERY connection, not just once.
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db() -> None:
    # Create the database folder if it does not exist yet.
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)

    conn = connect()
    try:
        # executescript runs several SQL statements in one go.
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS folders(
                FID INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                desc TEXT NOT NULL
            );

            -- CREATING THE ALBUM TABLE:
            CREATE TABLE IF NOT EXISTS albums(
                AID INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                desc TEXT NOT NULL
            );

            -- THE TABLE DEFINING THE MANY TO MANY RELATIONSHIP BETWEEN ALBUMS AND FOLDERS:
            CREATE TABLE IF NOT EXISTS folder_album(
                FID INTEGER NOT NULL REFERENCES folders(FID) ON DELETE CASCADE,
                AID INTEGER NOT NULL REFERENCES albums(AID) ON DELETE CASCADE,
                PRIMARY KEY (FID, AID)
            );
            """
        )
    finally:
        conn.close()


def get_db():
    # FastAPI "dependency": a route asks for it with  db = Depends(get_db).
    # FastAPI runs the code up to `yield`, gives the connection to the route,
    # and runs the `finally` part after the response has been produced.
    conn = connect()
    try:
        yield conn
    finally:
        conn.close()
