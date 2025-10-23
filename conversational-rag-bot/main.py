from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from models import ChatRequest, ChatResponse
from database import get_db_pool
from database import search_emails_db
from generator import build_conversational_prompt, generate_response
from session_manager import get_session_context, save_conversation
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    global db_pool
    try:
        db_pool = await get_db_pool()
        logger.info("Mock data store initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize data store: {e}")
        raise
    
    yield
    
    # Shutdown
    logger.info("Application shutdown complete")

app = FastAPI(title="Conversational RAG Chatbot", lifespan=lifespan)

# CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global connection pool
db_pool = None



@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """Main chat endpoint for conversational RAG"""
    try:
        logger.info(f"Processing chat request for session: {request.session_id}")
        
        # 1. Get chat history for session
        chat_history = await get_session_context(db_pool, request.session_id)
        
        # 2. Search relevant emails
        documents = await search_emails_db(db_pool, request.user_query, k=5)
        
        # 3. Build prompt with history and documents
        prompt = build_conversational_prompt(chat_history, documents, request.user_query)
        
        # 4. Generate response
        bot_response = generate_response(prompt)
        
        # 5. Save conversation to audit
        await save_conversation(db_pool, request.session_id, request.user_query, bot_response)
        
        # 6. Return response
        sources = [f"{doc.get('subject', 'Unknown')}" for doc in documents[:3]]
        
        logger.info(f"Successfully processed chat request for session: {request.session_id}")
        return ChatResponse(
            session_id=request.session_id,
            bot_response=bot_response,
            sources=sources
        )
        
    except Exception as e:
        logger.error(f"Error processing chat request: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
 
