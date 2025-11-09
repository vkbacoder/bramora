from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    DATABASE_URL: str
    SYNC_DATABASE_URL: str
    
    # --- JWT Settings ---
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60  # Default to 60 mins
    
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()