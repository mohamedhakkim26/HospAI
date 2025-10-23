from typing import List
import os
from dotenv import load_dotenv
import logging

load_dotenv()
logger = logging.getLogger(__name__)

def generate_embedding(text: str) -> List[float]:
    """Generate simple embedding for text"""
    try:
        # Simple hash-based embedding for basic functionality
        import hashlib
        text_hash = hashlib.md5(text.encode()).hexdigest()
        # Convert hash to simple numeric representation
        embedding = [float(ord(c)) for c in text_hash[:10]]
        return embedding
    except Exception as e:
        logger.error(f"Error generating embedding: {e}")
        return [0.0] * 10