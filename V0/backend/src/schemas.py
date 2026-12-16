# Pydantic models: the shape of the JSON that comes in and goes out.
# FastAPI uses them to read the request body and to draw the docs at /docs.
#
# name and desc are optional here on purpose: like V0, a missing or blank name
# must give  400 {"error": "... name is required"}, and the controllers check that.

from pydantic import BaseModel


class CreateAlbumRequest(BaseModel):
    name: str | None = None
    desc: str | None = None


class CreateFolderRequest(BaseModel):
    name: str | None = None
    desc: str | None = None


class AlbumResponse(BaseModel):
    id: int
    name: str
    desc: str


class FolderResponse(BaseModel):
    id: int
    name: str
    desc: str


class ErrorResponse(BaseModel):
    error: str
