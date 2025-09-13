import React, { useState } from "react";
import ChatMessage from "./ChatMessage";
import CitationButton from "./CitationButton";

interface Message {
  text: string;
  isUser: boolean;
}

interface ChatBoxProps {
  pdfFile: File | null;
}

const ChatBox: React.FC<ChatBoxProps> = ({ pdfFile }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    // add user message
    const newUserMsg: Message = { text: input, isUser: true };
    setMessages((prev) => [...prev, newUserMsg]);

    setTimeout(() => {
      const reply: Message = { text: input, isUser: false };
      setMessages((prev) => [...prev, reply]);
    }, 500);

    setInput(""); 
  };

  return (
    <div className="chat-box flex flex-col flex-1 gap-3 h-[400px]">
      {/* Intro card */}
      <div className="rounded-lg bg-gray-100 p-3">
        <h3 className="text-blue-600 mb-2 font-bold">Your Document is Ready!</h3>
        <p className="mb-2 text-sm text-blue-600">Now you can ask questions like:</p>
        <ul className="list-disc ps-5 text-sm text-blue-600">
          <li>Main topic?</li>
          <li>Summarize key points?</li>
        </ul>
      </div>

      {/* Messages */}
      <div className="messages flex-1 overflow-y-auto flex flex-col gap-2 pr-1">
        {messages.map((msg, i) => (
          <ChatMessage key={i} text={msg.text} isUser={msg.isUser}>
            {!msg.isUser && pdfFile && <CitationButton />}
          </ChatMessage>
        ))}
      </div>

      {/* Input */}
      <div className="chat-input flex absolute bottom-3 w-full">
        <input
          className="h-[40px] rounded-l-lg p-3 border border-blue-500 w-full focus:outline-none"
          type="text"
          placeholder="Ask about the document..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="h-[40px] bg-gradient-to-r from-blue-500 to-pink-500 text-white font-semibold px-6 rounded-r-lg shadow-md transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
