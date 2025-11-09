from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.sql import text

from app.db.session import get_db, engine
from app.db.base import Base
from app.api.v1.api import api_router  # <-- 1. IMPORT THE MAIN API ROUTER

# Create the main FastAPI app instance
app = FastAPI(title="E-Commerce API")


# --- Lifespan Event ---
@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)


# --- Include API Routers ---
# This line includes all routes from app/api/v1/api.py
app.include_router(api_router, prefix="/api/v1") # <-- 2. INCLUDE THE MAIN ROUTER


# --- API Routes ---
@app.get("/")
def read_root():
    return {"message": "Welcome to the E-Commerce API!"}

# Test endpoint to check database connection
@app.get("/db-test")
async def test_db(db: AsyncSession = Depends(get_db)):
    try:
        # Run a simple query to test the connection
        result = await db.execute(text("SELECT 1"))
        data = result.scalar()
        return {"db_status": "ok", "result": data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database connection error: {e}")