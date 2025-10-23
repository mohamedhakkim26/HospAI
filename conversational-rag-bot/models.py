from pydantic import BaseModel
from typing import List, Optional

class ChatRequest(BaseModel):
    session_id: str
    user_query: str

class ChatResponse(BaseModel):
    session_id: str
    bot_response: str
    sources: Optional[List[str]] = []

