from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.models.user import User
from app.schemas.user import UserCreate
from app.core.security import get_password_hash

async def get_user_by_email(db: AsyncSession, email: str) -> User | None:
    """
    Fetches a user from the database by their email.
    """
    result = await db.execute(select(User).where(User.email == email))
    return result.scalars().first()

async def create_user(db: AsyncSession, user: UserCreate) -> User:
    """
    Creates a new user in the database after hashing the password.
    """
    # Get the hashed password
    hashed_password = get_password_hash(user.password)
    
    # Create the new User model instance
    db_user = User(
        email=user.email,
        hashed_password=hashed_password,
        is_admin=user.is_admin  # This defaults to False from the schema
    )
    
    # Add to session, commit, and refresh
    db.add(db_user)
    await db.commit()
    await db.refresh(db_user)
    
    return db_user