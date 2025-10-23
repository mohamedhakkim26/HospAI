# 🏥 Email Dashboard with RAG Microservice

A healthcare email analytics dashboard with AI-powered conversational capabilities using PostgreSQL and Groq AI.

## 🚀 Features

- **📊 Interactive Dashboard** - Real-time email analytics with charts and KPIs
- **🤖 AI Chatbot** - RAG-powered conversational queries about your emails
- **🔍 Smart Search** - Natural language search through email content
- **📈 Analytics** - Category-wise filtering, time-based analysis, top senders
- **💾 PostgreSQL Integration** - Real database storage with session management

## 🏗️ Architecture

```
Frontend (Next.js) ←→ RAG Microservice (FastAPI) ←→ PostgreSQL
    Port 3000              Port 8000                Database
```

## 📋 Prerequisites

- Node.js 18+
- Python 3.8+
- PostgreSQL 12+
- Groq API Key

## ⚡ Quick Start

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd email-dashboard
```

### 2. Database Setup
```sql
-- Create database
CREATE DATABASE email_automation;

-- Run the SQL commands from SETUP.md
```

### 3. Environment Configuration
```bash
cp .env.example .env
# Edit .env with your credentials
```

### 4. Install Dependencies
```bash
# Frontend
cd email-dashboard
npm install

# Backend
cd ../conversational-rag-bot
pip install -r requirements.txt
```

### 5. Start Services
```bash
# Windows
start-services.bat

# Manual
python conversational-rag-bot/main.py  # Terminal 1
npm run dev --prefix email-dashboard   # Terminal 2
```

### 6. Access Application
- **Dashboard**: http://localhost:3000
- **RAG API**: http://localhost:8000
- **Health Check**: http://localhost:8000/health

## 💬 Example Queries

Try these in the chatbot:
- "Show me recent insurance claims"
- "What lab results came in today?"
- "How many billing emails this week?"
- "Find emails from Dr. Patel"

## 📁 Project Structure

```
email-dashboard/
├── email-dashboard/          # Next.js Frontend
│   ├── app/
│   │   ├── api/emails/      # Database API routes
│   │   ├── components/      # React components
│   │   └── page.tsx         # Main dashboard
│   └── package.json
├── conversational-rag-bot/   # FastAPI Backend
│   ├── database.py          # PostgreSQL integration
│   ├── generator.py         # AI response generation
│   ├── main.py             # FastAPI server
│   └── requirements.txt
├── .env.example             # Environment template
├── SETUP.md                # Detailed setup guide
└── start-services.bat      # Quick start script
```

## 🛠️ Tech Stack

**Frontend:**
- Next.js 15 with TypeScript
- Recharts for data visualization
- Tailwind CSS for styling

**Backend:**
- FastAPI with Python
- AsyncPG for PostgreSQL
- Groq AI for language processing

**Database:**
- PostgreSQL with email and chat history tables

## 🔧 Configuration

Key configuration files:
- `.env` - Database credentials and API keys
- `email-dashboard/app/api/emails/route.ts` - Frontend database connection
- `conversational-rag-bot/database.py` - Backend database connection

## 📊 Database Schema

```sql
-- Emails table
CREATE TABLE emails (
    id SERIAL PRIMARY KEY,
    sender VARCHAR(255) NOT NULL,
    subject TEXT NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    attachment TEXT,
    received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chat history table
CREATE TABLE chat_history (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(255) NOT NULL,
    sender VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For detailed setup instructions, see [SETUP.md](SETUP.md)

For issues and questions, please open a GitHub issue.