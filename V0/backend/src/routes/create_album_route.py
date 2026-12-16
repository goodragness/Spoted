# Python version of src/routes/createAlbumRoute.js
# APIRouter is FastAPI's version of express.Router().

import sqlite3

from fastapi import APIRouter, Depends

from src.controllers.create_album_controller import create_album_controller
from src.handingDb.db import get_db
from src.schemas import AlbumResponse, CreateAlbumRequest, ErrorResponse

router = APIRouter()


# A plain `def` (not `async def`) on purpose: sqlite3 is blocking,
# so FastAPI runs this on a worker thread and the server stays responsive.
@router.post(
    "/create",
    status_code=201,
    response_model=AlbumResponse,
    responses={400: {"model": ErrorResponse}, 500: {"model": ErrorResponse}},
)
def create_album_route(body: CreateAlbumRequest, db: sqlite3.Connection = Depends(get_db)):
    return create_album_controller(body, db)
