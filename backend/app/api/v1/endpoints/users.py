from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm # <-- 1. Import this
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import timedelta # <-- 2. Import this

from app.db.session import get_db
from app.schemas.user import UserCreate, UserOut
from app.schemas.token import Token # <-- 3. Import this
from app.crud import user as crud_user
from app.core.security import verify_password, create_access_token, get_current_user
from app.core.config import settings
from app.models.user import User # <-- 5. Import this

router = APIRouter()

# --- Registration Endpoint (already here) ---
@router.post("/register", response_model=UserOut, status_code=status.HTTP_201_CREATED)
async def register_user(
    user_in: UserCreate, 
    db: AsyncSession = Depends(get_db)
):
    existing_user = await crud_user.get_user_by_email(db, email=user_in.email)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email already exists.",
        )
    
    new_user = await crud_user.create_user(db, user=user_in)
    return new_user


# --- ⭐️ ADD THIS NEW ENDPOINT ⭐️ ---
@router.post("/login", response_model=Token)
async def login_for_access_token(
    db: AsyncSession = Depends(get_db),
    form_data: OAuth2PasswordRequestForm = Depends()
):
    """
    Handles user login and returns a JWT token.
    """
    # 1. Find the user by email (username field in the form)
    user = await crud_user.get_user_by_email(db, email=form_data.username)
    
    # 2. Check if user exists and password is correct
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # 3. Create the access token
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    # 4. Return the token
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me", response_model=UserOut)
async def read_users_me(
    current_user: User = Depends(get_current_user)
):
    """
    Get the profile for the currently logged-in user.
    """
    # The 'get_current_user' dependency does all the work.
    # If the code reaches this line, the user is authenticated.
    return current_user