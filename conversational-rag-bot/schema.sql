-- Database schema for conversational RAG bot

-- Emails table with text embeddings (using TEXT for now)
CREATE TABLE IF NOT EXISTS emails (
    id SERIAL PRIMARY KEY,
    subject TEXT NOT NULL,
    content TEXT NOT NULL,
    sender VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    embedding TEXT
);

-- Chat audit table for conversation history
CREATE TABLE IF NOT EXISTS chat_audit (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(255) NOT NULL,
    sender VARCHAR(10) NOT NULL CHECK (sender IN ('user', 'bot')),
    message TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_chat_audit_session ON chat_audit (session_id, timestamp);

-- Sample data
INSERT INTO emails (subject, content, sender, category) VALUES
('Appointment Reminder', 'Your appointment is scheduled for tomorrow at 2 PM', 'system@hospital.com', 'appointment'),
('Lab Results Available', 'Your recent lab results are now available in the patient portal', 'lab@hospital.com', 'results'),
('Insurance Update', 'Please update your insurance information', 'billing@hospital.com', 'billing');