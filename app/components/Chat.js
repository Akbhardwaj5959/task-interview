'use client';

import React, { useState } from 'react';
import axios from 'axios';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { text: input, sender: 'user' }]);
    setInput('');
    try {
      const { data } = await axios.post('/api/chat', { message: input });
      setMessages((prev) => [...prev, { text: data.reply, sender: 'bot' }]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col max-w-2xl bg-white p-4 rounded-lg shadow-lg h-[600px] mx-auto mb-8">
      <div className="flex-1 overflow-y-auto mb-4 space-y-2">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-lg max-w-xs ${
              msg.sender === 'user'
                ? 'bg-blue-600 text-white ml-auto'
                : 'bg-gray-200 text-black'
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="flex space-x-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-grow border border-gray-300 text-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button
          onClick={sendMessage}
          disabled={!input}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg disabled:bg-blue-300"
        >
          Send
        </button>
      </div>
    </div>
  );
}
