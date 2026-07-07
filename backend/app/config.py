from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # MongoDB. If mongodb_uri is unset, the app falls back to an in-memory
    # mock database (via mongomock-motor) so it still runs out of the box
    # in development. Set MONGODB_URI to use a real MongoDB (e.g. Atlas).
    mongodb_uri: str | None = None
    mongodb_db: str = "adornia"

    # Azure OpenAI. If any of these are unset, Esha's chat endpoint returns
    # a graceful fallback message instead of erroring.
    azure_openai_endpoint: str | None = None
    azure_openai_api_key: str | None = None
    azure_openai_deployment: str | None = None
    azure_openai_api_version: str = "2024-10-21"

    # CORS: comma-separated list of allowed frontend origins.
    frontend_origins: str = "http://localhost:3000"

    @property
    def frontend_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.frontend_origins.split(",") if origin.strip()]

    @property
    def azure_openai_configured(self) -> bool:
        return bool(
            self.azure_openai_endpoint
            and self.azure_openai_api_key
            and self.azure_openai_deployment
        )


@lru_cache
def get_settings() -> Settings:
    return Settings()
