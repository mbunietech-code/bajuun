import React from "react";
import { useContent } from "../ContentContext.jsx";
import { Inbox, Mail, Phone, User } from "lucide-react";
import "../css/Messages.css";

function Messages() {
  const { content, updateSection } = useContent();
  const messages = content.messages || [];

  const deleteMessage = (index) => {
    updateSection("messages", messages.filter((_, i) => i !== index));
  };

  return (
    <div className="messages-page">
      <div className="messages-header">
        <h2>Messages</h2>
        <p>{messages.length} messages received</p>
      </div>

      {messages.length === 0 ? (
        <div className="messages-empty">
          <Inbox size={40} />
          <p>No messages yet</p>
        </div>
      ) : (
        <div className="messages-list">
          {messages.map((msg, index) => (
            <div className="message-card" key={index}>
              <div className="message-top">
                <div className="message-title">
                  <strong>{msg.subject || "No Subject"}</strong>
                  <span className="message-date">{msg.date}</span>
                </div>

                <button
                  className="message-delete"
                  onClick={() => deleteMessage(index)}
                >
                  ✕
                </button>
              </div>

              <div className="message-meta">
                <span>
                  <User size={14} /> {msg.name}
                </span>
                <span>
                  <Mail size={14} /> {msg.email}
                </span>
                {msg.phone && (
                  <span>
                    <Phone size={14} /> {msg.phone}
                  </span>
                )}
              </div>

              <p className="message-body">{msg.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Messages;