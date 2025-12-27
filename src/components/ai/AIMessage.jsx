export default function AIMessage({ sender, text }) {
  const isUser = sender === "user";

  return (
    <div
      style={{
        textAlign: isUser ? "right" : "left",
        marginBottom: "8px"
      }}
    >
      <span
        style={{
          display: "inline-block",
          padding: "8px 12px",
          borderRadius: "12px",
          background: isUser ? "#DCF8C6" : "#F1F1F1",
          maxWidth: "80%"
        }}
      >
        {text}
      </span>
    </div>
  );
}
