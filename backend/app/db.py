import logging

from motor.motor_asyncio import AsyncIOMotorDatabase

from .config import get_settings

logger = logging.getLogger("adornia.db")


async def create_database() -> AsyncIOMotorDatabase:
    """Return a Motor-compatible database handle.

    Uses a real MongoDB when MONGODB_URI is set. Otherwise falls back to an
    in-memory mock database (mongomock-motor) so the API is runnable without
    any external setup during development. The fallback is not suitable for
    production; set MONGODB_URI there.
    """
    settings = get_settings()

    if settings.mongodb_uri:
        from motor.motor_asyncio import AsyncIOMotorClient

        client = AsyncIOMotorClient(settings.mongodb_uri)
        logger.info("Connected to MongoDB at configured MONGODB_URI")
        return client[settings.mongodb_db]

    try:
        from mongomock_motor import AsyncMongoMockClient
    except ImportError as exc:  # pragma: no cover
        raise RuntimeError(
            "MONGODB_URI is not set and mongomock-motor is not installed. "
            "Either set MONGODB_URI to a real MongoDB connection string, or "
            "install the dev requirements (pip install -r requirements-dev.txt) "
            "to use the in-memory fallback for local development."
        ) from exc

    logger.warning(
        "MONGODB_URI is not set — using an in-memory mock database. "
        "Data will NOT persist across restarts. Set MONGODB_URI for real storage."
    )
    client = AsyncMongoMockClient()
    return client[settings.mongodb_db]


async def ensure_seeded(db: AsyncIOMotorDatabase) -> None:
    from .seed_data import PRODUCTS

    if await db.products.count_documents({}) == 0:
        await db.products.insert_many(PRODUCTS)
        logger.info("Seeded products collection with %d items", len(PRODUCTS))
