import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { LoadingSpinner } from '../common/LoadingSpinner';

export const TextChat = ({ onSendMessage, isProcessing }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isProcessing) {
      onSendMessage(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const quickMessages = [
    "Hello! How are you feeling today?",
    "Can you help me with something?",
    "I'm feeling a bit down today",
    "Tell me something interesting",
    "What can you do to help me?"
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {quickMessages.map((quickMsg, index) => (
          <button
            key={index}
            onClick={() => onSendMessage(quickMsg)}
            disabled={isProcessing}
            className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1 rounded-full transition-colors disabled:opacity-50"
          >
            {quickMsg}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <div className="relative border-2 border-gray-600 rounded-lg bg-gray-800/50">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here... (Press Enter to send, Shift+Enter for new line)"
            disabled={isProcessing}
            rows={1}
            className="w-full px-4 py-3 bg-transparent text-white placeholder-gray-400 resize-none focus:outline-none max-h-32"
          />
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="text-xs text-gray-400">
            {message.length}/500 characters
          </div>

          <button
            type="submit"
            disabled={!message.trim() || isProcessing}
            className="btn-primary flex items-center space-x-2 px-4 py-2"
          >
            {isProcessing ? (
              <LoadingSpinner size="sm" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>{isProcessing ? 'Sending...' : 'Send'}</span>
          </button>
        </div>
      </form>

      {isProcessing && (
        <div className="flex items-center justify-center space-x-2 text-cyan-400 py-2">
          <LoadingSpinner size="sm" />
          <span className="text-sm">Aurora is thinking...</span>
        </div>
      )}
    </div>
  );
};