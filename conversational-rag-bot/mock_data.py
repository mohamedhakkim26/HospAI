from typing import List, Dict
from datetime import datetime

# Mock email data based on your dashboard
mock_emails = [
    {
        "id": "199fbe7c8e23e22c",
        "sender": "Ritesh Patel <ritesh262patel@gmail.com>",
        "subject": "Re: Patient Referral - Logan Williams",
        "timestamp": "19/10/2025, 10:40:20 am",
        "content": "This confirms your appointment on October 25, 2025 at 04:32 PM with Dr. Dr. Dixon. Please arrive 15 minutes early with your insurance card and photo ID. Location: 0676 John Centers Apt. 592, South",
        "category": "Doctor / Patient Communication",
        "attachment": "SAMPLE CONSULTATION REPORT - This report details a follow-up visit for John Q. Example (DOB: 01-Jan-1985) at USCGC Simmons on October 29, 2025, with Dr. Byrd. Chief Complaint: Persistent cough and intermittent sore throat for 7 days."
    },
    {
        "id": "399fbe7c8e23e27d",
        "sender": "Jane Roe <jane.roe@email.com>",
        "subject": "Lab Results Ready",
        "timestamp": "18/10/2025, 08:05:10 am",
        "content": "Dear Dr. Patel, patient Rahul's lab results for CBC and Thyroid Profile are attached.",
        "category": "Diagnostic Results",
        "attachment": "CBC: Normal, Thyroid: TSH slightly elevated. Review attached PDF."
    },
    {
        "id": "499fbe7c8e23e22f",
        "sender": "claims@insurer.com",
        "subject": "Claim Approved - Policy 123456",
        "timestamp": "18/10/2025, 02:35:17 pm",
        "content": "Your insurance claim #123456 has been approved for $1500. The statement is attached.",
        "category": "Insurance Claims",
        "attachment": "Breakdown: Consultation - $1300, X-ray - $200."
    },
    {
        "id": "599fbe7c8e23e21a",
        "sender": "billing@clinic.org",
        "subject": "Invoice for Consultation",
        "timestamp": "17/10/2025, 04:25:42 pm",
        "content": "Attached is your invoice for the consultation on October 15. Please pay online.",
        "category": "Billing / Payment",
        "attachment": "Total due: $400. Payment link inside."
    }
]

# In-memory chat history storage
chat_history_store = {}

def get_mock_emails() -> List[Dict]:
    """Return mock email data"""
    return mock_emails

def search_emails(query: str, k: int = 5) -> List[Dict]:
    """Simple text search in mock emails"""
    query_lower = query.lower()
    results = []
    
    for email in mock_emails:
        # Search in subject, content, and category
        searchable_text = f"{email['subject']} {email['content']} {email['category']}".lower()
        if query_lower in searchable_text:
            results.append(email)
    
    # Return top k results, or all emails if no matches
    return results[:k] if results else mock_emails[:k]

def get_chat_history(session_id: str, limit: int = 5) -> List[Dict]:
    """Get chat history for session"""
    if session_id not in chat_history_store:
        return []
    
    history = chat_history_store[session_id]
    return history[-limit:] if len(history) > limit else history

def save_message(session_id: str, sender: str, message: str):
    """Save message to chat history"""
    if session_id not in chat_history_store:
        chat_history_store[session_id] = []
    
    chat_history_store[session_id].append({
        "sender": sender,
        "message": message,
        "timestamp": datetime.now().isoformat()
    })