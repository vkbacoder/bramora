from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.sql import text

# --- 1. IMPORT CORSMiddleware ---
from fastapi.middleware.cors import CORSMiddleware

from app.db.session import get_db, engine
from app.db.base import Base
from app.api.v1.api import api_router

# Create the main FastAPI app instance
app = FastAPI(title="E-Commerce API")


# --- 2. ADD THIS MIDDLEWARE ---
# This must be near the top, before routers are included

# List of origins that are allowed to make requests
origins = [
    "http://localhost:5173", # Your React (Vite) frontend
    "http://localhost:3000", # In case you use Create React App
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,       # Specifies the allowed origins
    allow_credentials=True,      # Allows cookies (good for auth)
    allow_methods=["*"],         # Allows all methods (GET, POST, etc.)
    allow_headers=["*"],         # Allows all headers
)
# --- END OF NEW CODE ---


# --- Lifespan Event ---
@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        # We'll use Alembic for tables, so we can comment this out
        await conn.run_sync(Base.metadata.create_all)
        # pass # Alembic handles table creation now


# --- Include API Routers ---
app.include_router(api_router, prefix="/api/v1")


# --- API Routes ---
@app.get("/")
def read_root():
    return {"message": "Welcome to the E-Commerce API!"}

# Test endpoint to check database connection
@app.get("/db-test")
async def test_db(db: AsyncSession = Depends(get_db)):
    try:
        result = await db.execute(text("SELECT 1"))
        data = result.scalar()
        return {"db_status": "ok", "result": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database connection error: {e}")