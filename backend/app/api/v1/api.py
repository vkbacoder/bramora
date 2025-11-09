from fastapi import APIRouter

from app.api.v1.endpoints import users

# Create the main v1 router
api_router = APIRouter()

# Include the user router
api_router.include_router(users.router, prefix="/users", tags=["Users"])

# You can add more routers here as you build them
# api_router.include_router(products.router, prefix="/products", tags=["Products"])
# api_router.include_router(orders.router, prefix="/orders", tags=["Orders"])