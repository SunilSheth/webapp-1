import time
import uuid

from fastapi import APIRouter, Depends, Header, HTTPException, Request

from ..models import ShortlistItem, ShortlistItemIn

router = APIRouter(prefix="/api/shortlist", tags=["shortlist"])


def require_device_id(x_device_id: str | None = Header(default=None)) -> str:
    if not x_device_id:
        raise HTTPException(
            status_code=400,
            detail="X-Device-Id header is required to identify the shortlist owner",
        )
    return x_device_id


@router.get("", response_model=list[ShortlistItem])
async def list_shortlist(request: Request, device_id: str = Depends(require_device_id)):
    db = request.app.state.db
    cursor = db.shortlist.find({"deviceId": device_id}, {"_id": 0, "deviceId": 0}).sort(
        "addedAt", -1
    )
    return [doc async for doc in cursor]


@router.post("", response_model=ShortlistItem, status_code=201)
async def add_shortlist_item(
    item: ShortlistItemIn,
    request: Request,
    device_id: str = Depends(require_device_id),
):
    db = request.app.state.db
    doc = {
        **item.model_dump(),
        "id": str(uuid.uuid4()),
        "deviceId": device_id,
        "addedAt": int(time.time() * 1000),
    }
    await db.shortlist.insert_one(doc)
    doc.pop("_id", None)
    doc.pop("deviceId", None)
    return doc


@router.delete("/{item_id}", status_code=204)
async def remove_shortlist_item(
    item_id: str,
    request: Request,
    device_id: str = Depends(require_device_id),
):
    db = request.app.state.db
    result = await db.shortlist.delete_one({"id": item_id, "deviceId": device_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Shortlist item not found")
