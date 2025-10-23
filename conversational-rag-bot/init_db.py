import asyncio
import asyncpg
import os
from dotenv import load_dotenv
import logging

load_dotenv()
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def init_database():
    """Initialize database with schema and sample data"""
    try:
        conn = await asyncpg.connect(os.getenv("DATABASE_URL"))
        
        # Read and execute schema
        with open("schema.sql", "r") as f:
            schema = f.read()
        
        await conn.execute(schema)
        logger.info("Database initialized successfully")
        
        await conn.close()
    except Exception as e:
        logger.error(f"Database initialization failed: {e}")
        raise

if __name__ == "__main__":
    asyncio.run(init_database())