'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { CustomButton, CustomInput } from '../ui/UIElements';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');

  const chatMutation = useMutation({
    mutationFn: async (query: string) => {
      const {data} = await api.post('/api/ai/chat', { query });
      return data;
    },
    onSuccess: (data) => {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: data.summary  ?? 'I apologize, but I could not generate a response.',
          timestamp: new Date()
        }
      ]);
    },
    onError: () => {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I encountered an error processing your request.',
          timestamp: new Date()
        }
      ]);
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || chatMutation.isPending) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    chatMutation.mutate(input);
  };

  const suggestedQueries = [
    "How much time did I spend on work tasks this week?",
    "What are my overdue tasks?",
    "Show me my productivity trends",
    "What tasks should I prioritize today?"
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">AI Task Assistant</h1>

      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="font-semibold mb-2">Try asking:</h3>
        <div className="flex flex-wrap gap-2">
          {suggestedQueries.map((query, index) => (
            <button
              key={index}
              onClick={() => setInput(query)}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm hover:bg-blue-200"
            >
              {query}
            </button>
          ))}
        </div>
      </div>

    
      <div className="border rounded-lg p-4 h-96 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 h-full flex items-center justify-center">
            Ask me anything about your tasks! I can help you analyze your productivity, 
            find overdue tasks, or suggest improvements.
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md p-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            {chatMutation.isPending && (
              <div className="flex justify-start">
                <div className="bg-gray-200 p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

   
      <form onSubmit={handleSubmit} className="flex space-x-4">
        <CustomInput
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your tasks..."
          className="w-full h-full rounded p-2 "
        />
        <CustomButton
          type="submit"
          disabled={!input.trim() || chatMutation.isPending}
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
          label={chatMutation.isPending ? 'Thinking...' : 'Send'}
        />
      </form>
    </div>
  );
}