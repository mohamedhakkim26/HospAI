# Email Dashboard Setup Guide

## Prerequisites
- Node.js 18+
- Python 3.8+
- PostgreSQL 12+

## Quick Setup

### 1. Database Setup
```sql
-- Create database
CREATE DATABASE email_automation;

-- Create tables
\c email_automation;

CREATE TABLE emails (
    id SERIAL PRIMARY KEY,
    sender VARCHAR(255) NOT NULL,
    subject TEXT NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    attachment TEXT,
    received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE chat_history (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(255) NOT NULL,
    sender VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO emails (sender, subject, content, category, attachment, received_at) VALUES
('Dr. Patel <patel@clinic.com>', 'Patient Referral - John Doe', 'Appointment confirmed for Oct 25, 2025', 'Doctor / Patient Communication', 'Consultation report attached', '2025-10-19 10:40:20'),
('Lab Results <lab@hospital.com>', 'Lab Results Ready', 'CBC and Thyroid results attached', 'Diagnostic Results', 'CBC: Normal, TSH elevated', '2025-10-18 08:05:10'),
('Claims <claims@insurer.com>', 'Claim Approved #123456', 'Your claim has been approved for $1500', 'Insurance Claims', 'Breakdown: Consultation $1300, X-ray $200', '2025-10-18 14:35:17'),
('Billing <billing@clinic.com>', 'Invoice for Consultation', 'Invoice for Oct 15 consultation', 'Billing / Payment', 'Total due: $400', '2025-10-17 16:25:42');
```

### 2. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your database credentials
DB_HOST=localhost
DB_PORT=5432
DB_NAME=email_automation
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
GROQ_API_KEY=your_groq_api_key
```

### 3. Install Dependencies
```bash
# Frontend
cd email-dashboard
npm install

# Backend
cd ../conversational-rag-bot
pip install -r requirements.txt
```

### 4. Start Services
```bash
# Option 1: Use batch script
start-services.bat

# Option 2: Manual start
# Terminal 1 - Backend
cd conversational-rag-bot
python main.py

# Terminal 2 - Frontend  
cd email-dashboard
npm run dev
```

### 5. Access Application
- Dashboard: http://localhost:3000
- RAG API: http://localhost:8000

## Troubleshooting
- Ensure PostgreSQL is running
- Check database credentials in .env
- Verify tables are created with sample data