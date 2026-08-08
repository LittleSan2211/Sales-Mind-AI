from fastapi import FastAPI
import uvicorn
from core.config import settings

app = FastAPI()

@app.get("/")
def home():
    return {"database": settings.POSTGRES_DB}

if __name__ == "__main__" :
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)