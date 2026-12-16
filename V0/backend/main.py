# Python version of server.js
#
# Run it from the V0/backend folder:
#   uvicorn main:app --port 4000 --reload
# (port 4000, same as V0, so the frontend works without changes)

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from src.handingDb.db import init_db
from src.routes.create_album_route import router as create_album_router
from src.routes.create_folder_route import router as create_folder_router

logger = logging.getLogger(__name__)


# Runs once when the server starts: creates the database file and tables.
@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(title="Spoted API", lifespan=lifespan)

# Same as app.use(cors()) in V0: allow requests from any origin.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Same as app.use("/api/albums", ...) and app.use("/api/folders", ...) in V0.
app.include_router(create_album_router, prefix="/api/albums", tags=["albums"])
app.include_router(create_folder_router, prefix="/api/folders", tags=["folders"])


# ---- Error handlers --------------------------------------------------------
# V0 always answered errors as {"error": "..."}. FastAPI's default is
# {"detail": ...}, so these handlers keep the V0 shape the frontend expects.

# The body is not valid JSON, or a field has the wrong type
# (e.g. "name": 123). FastAPI's default here would be status 422.
@app.exception_handler(RequestValidationError)
async def validation_error_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(status_code=400, content={"error": "Invalid request body"})


# Errors FastAPI raises itself, e.g. 404 for an unknown URL
# or 405 for the wrong method (GET on a POST-only route).
@app.exception_handler(StarletteHTTPException)
async def http_error_handler(request: Request, exc: StarletteHTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": str(exc.detail)},
        headers=getattr(exc, "headers", None),
    )


# If something else goes wrong anywhere: same as the final app.use((err, req, res, next) => ...)
@app.exception_handler(Exception)
async def unexpected_error_handler(request: Request, exc: Exception):
    logger.exception("Unhandled error", exc_info=exc)
    return JSONResponse(status_code=500, content={"error": "Something went wrong"})


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="127.0.0.1", port=4000, reload=True)
