'use client'
import { useState, useEffect } from 'react'

export default function ServiceStatus() {
  const [ragStatus, setRagStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    const checkRagService = async () => {
      try {
        const response = await fetch('http://localhost:8000/health');
        setRagStatus(response.ok ? 'online' : 'offline');
      } catch {
        setRagStatus('offline');
      }
    };

    checkRagService();
    const interval = setInterval(checkRagService, 30000); // Check every 30s
    return () => clearInterval(interval);
  }, []);

  const statusColor = {
    checking: 'bg-yellow-500',
    online: 'bg-green-500',
    offline: 'bg-red-500'
  }[ragStatus];

  const statusText = {
    checking: 'Checking...',
    online: 'RAG Service Online',
    offline: 'RAG Service Offline'
  }[ragStatus];

  return (
    <div className="fixed top-4 right-4 flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-md border">
      <div className={`w-3 h-3 rounded-full ${statusColor}`}></div>
      <span className="text-sm font-medium text-gray-700">{statusText}</span>
    </div>
  );
}