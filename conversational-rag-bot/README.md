# Conversational RAG Bot

## Setup Instructions

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run Application**
   ```bash
   python main.py
   ```

## API Endpoints

- `POST /chat` - Main chat endpoint
- `GET /health` - Health check

## Features

- Conversational RAG with chat history
- Mock email data from your dashboard
- In-memory session management
- Groq API integration
- Text-based search functionality

## Mock Data

The application uses your dashboard's mock email data including:
- Patient referrals and appointments
- Lab results and diagnostic reports
- Insurance claims
- Billing information