import { useState } from "react";

const AIChatBox = ({ setProperties, setCity }) => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi 👋 Tell me what kind of place you’re looking for." }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { sender: "user", text: input }]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("http://localhost:5000/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
      });

      const data = await res.json();

      setMessages(prev => [...prev, { sender: "ai", text: data.reply }]);

      if (Array.isArray(data.properties)) {
        setProperties(data.properties);
      }

      if (data.city) {
        setCity(data.city);
      }

    } catch {
      setMessages(prev => [
        ...prev,
        { sender: "ai", text: "Something went wrong. Try again." }
      ]);
    }

    setIsTyping(false);
  };

  return (
    <div className="ai-chatbox">
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        {isTyping && <div className="message ai">Typing…</div>}
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder="e.g. PG in Bangalore under 10k"
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default AIChatBox;
