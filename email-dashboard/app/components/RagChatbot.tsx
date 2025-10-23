'use client'
const React = require('react')
const { useState } = React

interface Message {
  role: 'user' | 'assistant'
  content: string
  sources?: string[]
}

export default function RagChatbot() {
  // @ts-ignore
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hi! Ask about your emails, e.g. "Show last 3 insurance claims".' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}`);

  const send = async () => {
    if (!input.trim() || loading) return;
    
    const userMessage = input;
    setMessages((prev: Message[]) => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionId,
          user_query: userMessage
        })
      });

      if (!response.ok) throw new Error('Failed to get response');
      
      const data = await response.json();
      setMessages((prev: Message[]) => [...prev, {
        role: 'assistant',
        content: data.bot_response,
        sources: data.sources
      }]);
    } catch (error) {
      setMessages((prev: Message[]) => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please make sure the RAG service is running on port 8000.'
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl mt-10 border shadow-lg max-w-xl mx-auto">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Email Assistant</h3>
      <div className="max-h-96 overflow-y-auto mb-4">
        {messages.map((m: Message, i: number) => (
          <div key={i} className={`mb-3 ${m.role === 'user' ? 'text-blue-600' : 'text-green-600'}`}>
            <div className="font-semibold">{m.role === 'user' ? 'You:' : 'Assistant:'}</div>
            <div className="ml-2 mt-1">{m.content}</div>
            {m.sources && m.sources.length > 0 && (
              <div className="ml-2 mt-2 text-xs text-gray-500">
                <strong>Sources:</strong> {m.sources.join(', ')}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="text-gray-500 italic">Assistant is thinking...</div>
        )}
      </div>
      <div className="flex mt-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your emails..."
          className="border rounded-lg p-2 flex-1 text-gray-900 bg-white dark:bg-gray-800 dark:text-white"
          onKeyDown={(e) => e.key === 'Enter' && send()}
          disabled={loading}
        />
        <button 
          className={`ml-2 px-4 py-2 rounded-lg text-white ${
            loading ? 'bg-gray-400' : 'bg-blue-500 hover:bg-blue-600'
          }`} 
          onClick={send}
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
}