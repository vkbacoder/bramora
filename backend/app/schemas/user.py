from pydantic import BaseModel, EmailStr

# --- User Schemas ---

# 1. Base Schema: Shared properties
class UserBase(BaseModel):
    email: EmailStr
    is_admin: bool = False

# 2. Schema for Creation (what the user sends to /register)
# It includes the password.
class UserCreate(UserBase):
    password: str

# 3. Schema for Reading (what the API returns)
# It should NEVER include the password.
class UserOut(UserBase):
    id: int

    # This tells Pydantic to read data even if it's not a dict,
    # but an ORM model (like our User model)
    class Config:
        from_attributes = True

# 4. Schema for User in DB (includes the hashed password)
# This is an internal schema, useful for reading from the DB
class UserInDB(UserBase):
    id: int
    hashed_password: str

    class Config:
        from_attributes = True