# Python version of src/controllers/createAlbumController.js
#
# The purpose of the controller is to get the request from the route,
# check the data for errors, and then call the right service.

import logging
import sqlite3

from fastapi.responses import JSONResponse

from src.schemas import CreateAlbumRequest
from src.services.create_album_service import create_album

logger = logging.getLogger(__name__)


def create_album_controller(body: CreateAlbumRequest, db: sqlite3.Connection) -> JSONResponse:
    name = body.name.strip() if body.name is not None else ""

    # if the name is not provided then return an error:
    if not name:
        return JSONResponse(status_code=400, content={"error": "Album name is required"})

    # if the name is provided then try calling the service:
    try:
        album = create_album(db, name=name, desc=body.desc)
        return JSONResponse(status_code=201, content=album)
    # if that doesn't work out then log the error and return a 500.
    except Exception:
        logger.exception("Failed to create album")
        return JSONResponse(status_code=500, content={"error": "Failed to create album"})
