// app/mock/emails.ts

export interface EmailRecord {
    id: string;
    sender: string;
    subject: string;
    timestamp: string; // '19/10/2025, 10:40:20 am'
    content: string;
    category: string;
    attachment?: string;
  }
  
  export const mockEmails: EmailRecord[] = [
    {
      id: "199fbe7c8e23e22c",
      sender: "Ritesh Patel <ritesh262patel@gmail.com>",
      subject: "Re: Patient Referral - Logan Williams",
      timestamp: "19/10/2025, 10:40:20 am",
      content: "This confirms your appointment on October 25, 2025 at 04:32 PM with Dr. Dr. Dixon. Please arrive 15 minutes early with your insurance card and photo ID. Location: 0676 John Centers Apt. 592, South",
      category: "Doctor / Patient Communication",
      attachment: `SAMPLE CONSULTATION REPORT
  
  This report details a follow-up visit for John Q. Example (DOB: 01-Jan-1985) at USCGC Simmons on October 29, 2025, with Dr. Byrd.
  
  Chief Complaint: Persistent cough and intermittent sore throat for 7 days.
  
  History of Present Illness: Symptoms include non-productive cough, mild sore throat, and intermittent low-grade fever (max 100.6°F), with partial relief from OTC acetaminophen and throat lozenges. No shortness of breath or chest pain. NKDA.
  
  Past Medical History: Controlled hypertension.
  
  Physical Exam: Patient is alert, in no acute distress, with stable vitals (Temp 99.8°F). Exam showed a mildly erythematous posterior pharynx and clear lungs.
  
  Assessment: Likely acute viral upper respiratory infection (URI) and mild viral pharyngitis, with stable hypertension.
  
  Plan: Symptomatic treatment including continued acetaminophen, throat lozenges, increased oral fluids, rest, and supportive care.`,
    },
    {
      id: "399fbe7c8e23e27d",
      sender: "Jane Roe <jane.roe@email.com>",
      subject: "Lab Results Ready",
      timestamp: "18/10/2025, 08:05:10 am",
      content: "Dear Dr. Patel, patient Rahul's lab results for CBC and Thyroid Profile are attached.",
      category: "Diagnostic Results",
      attachment: "CBC: Normal, Thyroid: TSH slightly elevated. Review attached PDF.",
    },
    {
      id: "499fbe7c8e23e22f",
      sender: "claims@insurer.com",
      subject: "Claim Approved - Policy 123456",
      timestamp: "18/10/2025, 02:35:17 pm",
      content: "Your insurance claim #123456 has been approved for $1500. The statement is attached.",
      category: "Insurance Claims",
      attachment: "Breakdown: Consultation - $1300, X-ray - $200.",
    },
    {
      id: "599fbe7c8e23e21a",
      sender: "billing@clinic.org",
      subject: "Invoice for Consultation",
      timestamp: "17/10/2025, 04:25:42 pm",
      content: "Attached is your invoice for the consultation on October 15. Please pay online.",
      category: "Billing / Payment",
      attachment: "Total due: $400. Payment link inside.",
    },
    // Add more dummy emails for a richer chart!
  ]
  