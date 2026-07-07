import logging

from fastapi import APIRouter, HTTPException, Request

from ..config import get_settings
from ..esha import ESHA_FALLBACK_MESSAGE, build_system_prompt
from ..models import ChatRequest, ChatResponse, Product

logger = logging.getLogger("adornia.chat")

router = APIRouter(prefix="/api/esha", tags=["esha"])


@router.post("/chat", response_model=ChatResponse)
async def chat(body: ChatRequest, request: Request):
    if not body.messages:
        raise HTTPException(status_code=400, detail="messages is required")

    settings = get_settings()
    if not settings.azure_openai_configured:
        return ChatResponse(reply=ESHA_FALLBACK_MESSAGE, configured=False)

    db = request.app.state.db
    products = [Product(**doc) async for doc in db.products.find({}, {"_id": 0})]
    system_prompt = build_system_prompt(products, body.context)

    from openai import AsyncAzureOpenAI

    client = AsyncAzureOpenAI(
        api_key=settings.azure_openai_api_key,
        azure_endpoint=settings.azure_openai_endpoint,
        api_version=settings.azure_openai_api_version,
    )

    try:
        response = await client.chat.completions.create(
            model=settings.azure_openai_deployment,
            max_tokens=512,
            messages=[{"role": "system", "content": system_prompt}]
            + [{"role": m.role, "content": m.content} for m in body.messages],
        )
    except Exception:
        logger.exception("Esha chat error")
        raise HTTPException(
            status_code=502,
            detail="Esha is having trouble responding right now. Please try again shortly.",
        )

    reply = (response.choices[0].message.content or "").strip()
    return ChatResponse(
        reply=reply or "Sorry, I didn't quite catch that — could you try again?",
        configured=True,
    )
