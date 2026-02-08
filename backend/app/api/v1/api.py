from fastapi import APIRouter

from app.api.v1.endpoints import users, products

# Create the main v1 router
api_router = APIRouter()

# Include the user router
api_router.include_router(users.router, prefix="/users", tags=["Users"])
api_router.include_router(products.router, prefix="/products", tags=["Products"])
