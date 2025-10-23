import requests
import json
from typing import List, Dict
import os
from dotenv import load_dotenv
import logging

load_dotenv()
logger = logging.getLogger(__name__)

def build_conversational_prompt(
    chat_history: List[Dict],
    retrieved_docs: List[Dict],
    user_query: str
) -> str:
    """Build prompt with chat history and retrieved context"""
    
    # Format chat history
    history_text = ""
    for msg in chat_history:
        sender_label = "User" if msg['sender'] == 'user' else "Assistant"
        history_text += f"{sender_label}: {msg['message']}\n"
    
    # Format retrieved documents
    docs_text = ""
    for idx, doc in enumerate(retrieved_docs, 1):
        docs_text += f"\nDocument {idx}:\n"
        docs_text += f"Subject: {doc.get('subject', 'N/A')}\n"
        docs_text += f"Content: {doc.get('content', 'N/A')}\n"
        docs_text += f"Category: {doc.get('category', 'N/A')}\n"
        if doc.get('attachment'):
            docs_text += f"Attachment: {doc.get('attachment')}\n"
    
    # Construct full prompt
    prompt = f"""You are a helpful AI assistant for a healthcare organization. Answer questions based on the conversation history and relevant documents provided.

Chat History:
{history_text}

Relevant Documents:
{docs_text}

User Question: {user_query}

Provide a concise, direct response (2-3 sentences max) based on the context above. Include specific details from attachments when available. If the answer isn't in the documents, politely say you don't have that information."""
    
    return prompt

def generate_response(prompt: str) -> str:
    """Generate response using Groq API directly"""
    try:
        url = "https://api.groq.com/openai/v1/chat/completions"
        headers = {
            "Authorization": f"Bearer {os.getenv('GROQ_API_KEY')}",
            "Content-Type": "application/json"
        }
        
        data = {
            "model": "llama-3.1-8b-instant",
            "messages": [
                {"role": "system", "content": "You are a helpful healthcare assistant."},
                {"role": "user", "content": prompt[:4000]}  # Limit prompt length
            ],
            "max_tokens": 500,
            "temperature": 0.7
        }
        
        response = requests.post(url, headers=headers, json=data, timeout=30)
        
        if response.status_code != 200:
            logger.error(f"API Error {response.status_code}: {response.text}")
            return "I'm having trouble generating a response right now. Please try again."
        
        result = response.json()
        return result["choices"][0]["message"]["content"].strip()
        
    except Exception as e:
        logger.error(f"Error generating response: {e}")
        return "I'm having trouble generating a response right now. Please try again."