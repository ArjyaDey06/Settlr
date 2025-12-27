export default function PropertyCard({ property }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        margin: "10px",
        padding: "12px",
        borderRadius: "8px"
      }}
    >
      <h3>{property.title}</h3>
      <p><strong>₹{property.rent}</strong> / month</p>
      <p>{property.city}</p>

      {/* TAGS */}
      <div style={{ margin: "8px 0" }}>
        <span style={{ marginRight: "6px" }}>{property.type}</span>
        <span>{property.furnishing}</span>
      </div>

      {/* ACTIONS */}
      <div style={{ marginTop: "10px" }}>
        <a
          href={`tel:${property.phone}`}
          style={{
            marginRight: "10px",
            textDecoration: "none",
            color: "white",
            background: "#007bff",
            padding: "6px 10px",
            borderRadius: "4px"
          }}
        >
          📞 Call Owner
        </a>

        <button disabled style={{ padding: "6px 10px" }}>
          💬 Chat (coming soon)
        </button>
      </div>
    </div>
  );
}
