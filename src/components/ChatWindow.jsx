import React from "react";
import ReactMarkdown from "react-markdown";

export default function ChatWindow({ messages }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, height: 300, overflowY: "auto" }}>
      {messages.map((msg, i) => (
        <div key={i} style={{ margin: "8px 0" }}>
          <b>{msg.role === "user" ? "Você" : "IA"}:</b>
          <ReactMarkdown>{msg.content}</ReactMarkdown>
        </div>
      ))}
    </div>
  );
}
