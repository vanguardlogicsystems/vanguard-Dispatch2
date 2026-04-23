// components/Footer.jsx
export default function Footer() {
  return (
    <div style={{
      borderTop: "1px solid #e5e7eb",
      padding: "12px 28px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "#fff",
    }}>
      <span style={{ fontSize: 11, color: "#9ca3af", fontWeight: 400, letterSpacing: "0.04em" }}>
        Vanguard Logic Systems
      </span>
      <span style={{ fontSize: 11, color: "#d1d5db" }}>
        Vanguard Dispatch · MVP
      </span>
    </div>
  );
}
