from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.sql import text  # For a simple test query

from app.db.session import get_db, engine
from app.db.base import Base

# Create the main FastAPI app instance
app = FastAPI(title="E-Commerce API")


# --- Lifespan Event ---
# This code runs when your app starts and stops
@app.on_event("startup")
async def on_startup():
    # This will create your database tables
    # (Only runs if the tables don't exist)
    async with engine.begin() as conn:
        # Use this if you want to drop and recreate tables on every start (for dev)
        # await conn.run_sync(Base.metadata.drop_all) 
        await conn.run_sync(Base.metadata.create_all)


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