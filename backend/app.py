from fastapi import FastAPI
import uvicorn
from core.config import settings
from fastapi.middleware.cors import CORSMiddleware

from api.auth import router as auth_router

# FastAPI application instantiate 
app = FastAPI(
    title="SalesMind AI API",
    version="1.0.0"
)

# 2. CORS Middleware configuration (React Frontend se calls allow karne ke liye)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. AUTH ROUTER REGISTER/INCLUDE KAREIN
app.include_router(auth_router, prefix="/api/v1")

@app.get("/")
def home():
    return {"database": "completed"}

if __name__ == "__main__" :
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)