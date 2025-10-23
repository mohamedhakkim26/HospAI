-- Create emails table
CREATE TABLE IF NOT EXISTS emails (
    id SERIAL PRIMARY KEY,
    sender VARCHAR(255) NOT NULL,
    subject TEXT NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    attachment TEXT,
    received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create chat history table
CREATE TABLE IF NOT EXISTS chat_history (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(255) NOT NULL,
    sender VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample email data
INSERT INTO emails (sender, subject, content, category, attachment, received_at) VALUES
('Ritesh Patel <ritesh262patel@gmail.com>', 'Re: Patient Referral - Logan Williams', 'This confirms your appointment on October 25, 2025 at 04:32 PM with Dr. Dr. Dixon. Please arrive 15 minutes early with your insurance card and photo ID. Location: 0676 John Centers Apt. 592, South', 'Doctor / Patient Communication', 'SAMPLE CONSULTATION REPORT - This report details a follow-up visit for John Q. Example (DOB: 01-Jan-1985) at USCGC Simmons on October 29, 2025, with Dr. Byrd. Chief Complaint: Persistent cough and intermittent sore throat for 7 days.', '2025-10-19 10:40:20'),
('Jane Roe <jane.roe@email.com>', 'Lab Results Ready', 'Dear Dr. Patel, patient Rahul''s lab results for CBC and Thyroid Profile are attached.', 'Diagnostic Results', 'CBC: Normal, Thyroid: TSH slightly elevated. Review attached PDF.', '2025-10-18 08:05:10'),
('claims@insurer.com', 'Claim Approved - Policy 123456', 'Your insurance claim #123456 has been approved for $1500. The statement is attached.', 'Insurance Claims', 'Breakdown: Consultation - $1300, X-ray - $200.', '2025-10-18 14:35:17'),
('billing@clinic.org', 'Invoice for Consultation', 'Attached is your invoice for the consultation on October 15. Please pay online.', 'Billing / Payment', 'Total due: $400. Payment link inside.', '2025-10-17 16:25:42');

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_emails_received_at ON emails(received_at);
CREATE INDEX IF NOT EXISTS idx_emails_category ON emails(category);
CREATE INDEX IF NOT EXISTS idx_chat_history_session ON chat_history(session_id);
CREATE INDEX IF NOT EXISTS idx_emails_search ON emails USING gin(to_tsvector('english', subject || ' ' || content));