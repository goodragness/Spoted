# Python version of src/routes/createFolderRoute.js

import sqlite3

from fastapi import APIRouter, Depends

from src.controllers.create_folder_controller import create_folder_controller
from src.handingDb.db import get_db
from src.schemas import CreateFolderRequest, ErrorResponse, FolderResponse

router = APIRouter()


@router.post(
    "/create",
    status_code=201,
    response_model=FolderResponse,
    responses={400: {"model": ErrorResponse}, 500: {"model": ErrorResponse}},
)
def create_folder_route(body: CreateFolderRequest, db: sqlite3.Connection = Depends(get_db)):
    return create_folder_controller(body, db)
