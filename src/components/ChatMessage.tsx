import React, { type ReactNode } from "react";

interface ChatMessageProps {
  text: string;
  isUser: boolean;
  children?: ReactNode;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ text, isUser, children }) => {
  return (
    <div className={`px-3 py-2 rounded-2xl max-w-[75%] break-words ${
    isUser
      ? "self-end bg-gray-700 text-white"
      : "self-start bg-gray-100 text-gray-800"
  }`}
>
      <p className="m-0">{text}</p>
      
    </div>
  );
};

export default ChatMessage;
