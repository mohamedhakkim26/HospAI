from typing import List, Dict
import logging
from mock_data import search_emails

logger = logging.getLogger(__name__)

async def retrieve_documents(pool, query: str, k: int = 5) -> List[Dict]:
    """Retrieve top-k relevant documents based on query"""
    try:
        documents = search_emails(query, k)
        logger.info(f"Retrieved {len(documents)} documents for query: {query}")
        return documents
    except Exception as e:
        logger.error(f"Error retrieving documents: {e}")
        return []