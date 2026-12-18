import React, { useRef, useEffect } from 'react';
import { ChatMessage } from './ChatMessage';
import { TypingIndicator } from './TypingIndicator';

export const ChatMessages = ({
  messages,
  isTyping,
  onSuggestionClick,
  onRegenerate
}) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2 select-text">
      {messages.map((msg, index) => (
        <ChatMessage
          key={msg.id || index}
          message={msg}
          isLatestAi={msg.sender === 'ai' && index === messages.length - 1}
          onSuggestionClick={onSuggestionClick}
          onRegenerate={onRegenerate}
        />
      ))}

      {isTyping && <TypingIndicator />}

      <div ref={messagesEndRef} />
    </div>
  );
};
