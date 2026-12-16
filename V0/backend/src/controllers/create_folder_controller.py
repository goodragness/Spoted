# Python version of src/controllers/createFolderController.js

import logging
import sqlite3

from fastapi.responses import JSONResponse

from src.schemas import CreateFolderRequest
from src.services.create_folder_service import create_folder

logger = logging.getLogger(__name__)


def create_folder_controller(body: CreateFolderRequest, db: sqlite3.Connection) -> JSONResponse:
    name = body.name.strip() if body.name is not None else ""

    # if the name is not provided then return an error:
    if not name:
        return JSONResponse(status_code=400, content={"error": "Folder name is required"})

    # if the name is provided then try calling the service and return a success response:
    try:
        folder = create_folder(db, name=name, desc=body.desc)
        return JSONResponse(status_code=201, content=folder)
    # if the service throws an error then log it and return status 500.
    except Exception:
        logger.exception("Failed to create folder")
        return JSONResponse(status_code=500, content={"error": "Failed to create folder"})
