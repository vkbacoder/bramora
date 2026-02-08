from sqlalchemy.orm import DeclarativeBase

# The base class all your models will inherit from
class Base(DeclarativeBase):
    pass

# Import models here so Alembic/SQLAlchemy can find them
from app.models.product import Product
from app.models.user import User  # Assuming User model exists
