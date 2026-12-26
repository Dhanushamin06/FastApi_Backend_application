from pathlib import Path
import pstats
from typing import Optional

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.params import Body
from pydantic import BaseModel
from random import randrange


from fastapi import FastAPI, HTTPException, Response, status

BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"

app = FastAPI(title="FastAPI Blog Demo",debug=True)
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

class Post(BaseModel):
    title:str
    content:str
    published:bool=True
    rating:Optional[int]=None

class update_post(BaseModel):
    title:str
    content:str
    rating:Optional[int]=None

posts = [
    {
        "id": 1,
        "author": "Corey Schafer",
        "title": "FastAPI is Awesome",
        "content": "This framework is really easy to use and super fast.",
        "date_posted": "April 20, 2025",
    },
    {
        "id": 2,
        "author": "Jane Doe",
        "title": "Python is Great for Web Development",
        "content": "A great language for web development, and FastAPI makes it even better.",
        "date_posted": "April 21, 2025",
    },
]


@app.get("/")
def home():
    return FileResponse(STATIC_DIR / "index.html")

@app.get("/favicon.ico", include_in_schema=False)
def favicon():
    return FileResponse(STATIC_DIR / "favicon.svg", media_type="image/svg+xml")

@app.get("/api/posts")
def return_posts():
    return posts