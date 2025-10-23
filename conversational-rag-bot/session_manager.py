from database import fetch_chat_history, log_message
from typing import List, Dict
import logging

logger = logging.getLogger(__name__)

async def get_session_context(pool, session_id: str, limit: int = 5) -> List[Dict]:
    """Get chat history for a session"""
    try:
        return await fetch_chat_history(pool, session_id, limit)
    except Exception as e:
        logger.error(f"Error fetching session context: {e}")
        return []

async def save_conversation(pool, session_id: str, user_query: str, bot_response: str):
    """Save user query and bot response to audit table"""
    try:
        await log_message(pool, session_id, "user", user_query)
        await log_message(pool, session_id, "bot", bot_response)
    except Exception as e:
        logger.error(f"Error saving conversation: {e}")
        raise