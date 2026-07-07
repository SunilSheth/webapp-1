from fastapi import APIRouter, HTTPException, Query, Request

from ..models import Category, Gemstone, Metal, Product

router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("", response_model=list[Product])
async def list_products(
    request: Request,
    category: Category | None = None,
    metal: Metal | None = None,
    gemstone: Gemstone | None = None,
    q: str | None = Query(default=None, description="Free-text search"),
    max_price: float | None = None,
):
    db = request.app.state.db
    query: dict = {}
    if category:
        query["category"] = category
    if metal:
        query["metal"] = metal
    if gemstone:
        query["gemstone"] = gemstone
    if max_price is not None:
        query["price"] = {"$lte": max_price}
    if q:
        query["$or"] = [
            {"name": {"$regex": q, "$options": "i"}},
            {"description": {"$regex": q, "$options": "i"}},
            {"tags": {"$regex": q, "$options": "i"}},
            {"style": {"$regex": q, "$options": "i"}},
        ]

    cursor = db.products.find(query, {"_id": 0})
    return [doc async for doc in cursor]


@router.get("/{product_id}", response_model=Product)
async def get_product(product_id: str, request: Request):
    db = request.app.state.db
    doc = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Product not found")
    return doc
