from typing import List, Dict
import logging
import asyncpg
import os
from dotenv import load_dotenv

load_dotenv()
logger = logging.getLogger(__name__)

async def get_db_pool():
    """Create PostgreSQL connection pool"""
    try:
        pool = await asyncpg.create_pool(
            host='localhost',
            port=5432,
            database='email_automation',
            user='postgres',
            password='2004',
            min_size=1,
            max_size=10
        )
        logger.info("PostgreSQL connection pool created")
        return pool
    except Exception as e:
        logger.error(f"Failed to create database pool: {e}")
        raise

async def fetch_chat_history(pool, session_id: str, limit: int = 5) -> List[Dict]:
    """Fetch recent chat history for a session"""
    try:
        async with pool.acquire() as conn:
            rows = await conn.fetch(
                "SELECT sender, message, created_at FROM chat_history WHERE session_id = $1 ORDER BY created_at DESC LIMIT $2",
                session_id, limit
            )
            return [dict(row) for row in rows]
    except Exception as e:
        logger.error(f"Error fetching chat history: {e}")
        return []

async def log_message(pool, session_id: str, sender: str, message: str):
    """Log a message to chat history"""
    try:
        async with pool.acquire() as conn:
            await conn.execute(
                "INSERT INTO chat_history (session_id, sender, message) VALUES ($1, $2, $3)",
                session_id, sender, message
            )
    except Exception as e:
        logger.error(f"Error logging message: {e}")
        raise

async def search_emails_db(pool, query: str, k: int = 5) -> List[Dict]:
    """Search emails in PostgreSQL database"""
    try:
        async with pool.acquire() as conn:
            # Simple text search across subject and content
            rows = await conn.fetch(
                """
                SELECT id, sender, subject, content, category, attachment, received_at
                FROM emails 
                WHERE subject ILIKE $1 OR content ILIKE $1 OR category ILIKE $1
                ORDER BY received_at DESC
                LIMIT $2
                """,
                f"%{query}%", k
            )
            return [dict(row) for row in rows]
    except Exception as e:
        logger.error(f"Error searching emails: {e}")
        return []