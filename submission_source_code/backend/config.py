import os
from pydantic import ConfigDict
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    model_config = ConfigDict(env_file=".env")
    
    # Database Configuration (PostgreSQL or SQLite)
    DATABASE_URL: str = "sqlite:///./data/comments.db"
    # For PostgreSQL use: postgresql://user:password@localhost:5432/arcana_db
    
    # Logging
    LOG_LEVEL: str = "INFO"
    
    # Model Configuration
    OLLAMA_MODEL: str = "llama3.2"
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    
    # Groq API (for production) - Load from environment variable only
    GROQ_API_KEY: str = ""

settings = Settings()
