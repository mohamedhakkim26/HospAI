// components/MockRagChatbot.tsx
'use client'
import { useState } from 'react'

export default function MockRagChatbot() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! Ask about your emails, e.g. "Show last 3 insurance claims".' }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', content: input }]);
    // "Fake" bot logic: return a canned answer after 1 second.
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: `Mock answer for: "${input}" (This will be powered by RAG soon).` }
      ]);
    }, 1000);
    setInput('');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl mt-10 border shadow-lg max-w-xl mx-auto">
      {messages.map((m, i) => (
        <div key={i} className={`mb-2 ${m.role === 'user' ? 'text-blue-600' : 'text-green-600'}`}>
          <b>{m.role === 'user' ? 'You:' : 'Bot:'}</b> {m.content}
        </div>
      ))}
      <div className="flex mt-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask anything about analytics..."
          className="border rounded-lg p-2 flex-1"
          onKeyDown={e => e.key === 'Enter' && send()}
        />
        <button className="ml-2 px-4 py-2 bg-blue-500 text-white rounded-lg" onClick={send}>
          Send
        </button>
      </div>
    </div>
  );
}
