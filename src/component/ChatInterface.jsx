import React, { useState, useEffect, useRef } from "react";
import "./ChatInterface.css";

const ChatInterface = ({ webhookUrl = "YOUR_N8N_WEBHOOK_URL" }) => {
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Generate or retrieve session ID
  const [sessionId] = useState(() => {
    const existing = localStorage.getItem("chat_session_id");
    if (existing) return existing;
    const newId = crypto.randomUUID();
    localStorage.setItem("chat_session_id", newId);
    return newId;
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    setMessages((prev) => [...prev, { text: userMessage, sender: "user" }]);
    setIsLoading(true);

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "sendMessage",
          sessionId: sessionId,
          chatInput: userMessage,
        }),
      });

      const data = await response.json();
      // n8n Chat Trigger usually returns { output: "..." } or similar
      const botText = data.output || data.text || JSON.stringify(data);

      setMessages((prev) => [...prev, { text: botText, sender: "bot" }]);
    } catch (error) {
      console.error("Error sending to n8n:", error);
      setMessages((prev) => [
        ...prev,
        { text: "Error connecting to server.", sender: "bot" },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div
      className="chat-interface-wrapper"
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message-row ${msg.sender}`}>
            {msg.sender === "bot" && (
              <div className="avatar bot-avatar">
                <i className="bi bi-robot"></i>
              </div>
            )}
            <div className={`message-bubble ${msg.sender}`}>{msg.text}</div>
            {msg.sender === "user" && (
              <div className="avatar user-avatar">
                <i className="bi bi-person-circle"></i>
              </div>
            )}
          </div>
        ))}
        {isLoading && <div className="message-bubble bot">Thinking...</div>}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          className="chat-input"
          placeholder="What do you want to know?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
        />

        <div className="auto-selector">
          <i className="bi bi-rocket-takeoff rocket-icon"></i>
          <span className="auto-text">Auto</span>
          <i className="bi bi-chevron-down chevron-icon"></i>
        </div>

        <button className="upload-button" aria-label="Upload file">
          <i className="bi bi-cloud-arrow-up upload-icon"></i>
        </button>

        <button
          className="send-button"
          onClick={handleSend}
          aria-label="Send message"
          disabled={isLoading}
        >
          <i className="bi bi-arrow-up-circle-fill send-icon"></i>
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;
