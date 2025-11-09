from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from typing import AsyncGenerator

from app.core.config import settings

# 1. Create the Async Engine
engine = create_async_engine(
    settings.DATABASE_URL,
    echo=True,  # Log SQL queries (good for dev)
    pool_pre_ping=True
)

# 2. Create the Async SessionMaker
# This is a factory for new AsyncSession objects
AsyncSessionLocal = sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,  # Good default for FastAPI
    autocommit=False,
    autoflush=False,
)

# 3. Create the Database Dependency
# This is a key part of FastAPI.
# It's an async generator that will:
# 1. Create a session when a request comes in.
# 2. 'yield' that session to the API endpoint.
# 3. Automatically close the session when the request is done.
async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()