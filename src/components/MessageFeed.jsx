// components/MessageFeed.jsx
import { useEffect, useRef } from "react";

export default function MessageFeed({ messages, filter }) {
  const feedRef = useRef(null);

  const visible = filter === "All"
    ? messages
    : messages.filter(m =>
        m.to === filter || m.from === filter ||
        m.to === "sys" || m.to === "All"
      );

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages]);

  const formatFrom = (from) => {
    if (from === "dispatcher") return "Dispatcher";
    if (from === "sys") return "System";
    return from;
  };

  return (
    <div
      ref={feedRef}
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "16px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      {visible.length === 0 && (
        <div style={{ textAlign: "center", color: "#9ca3af", fontSize: 13, marginTop: 40 }}>
          No messages for {filter}
        </div>
      )}
      {visible.map((m, i) => {
        if (m.isAlert) {
          return (
            <div
              key={m.id}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                padding: "10px 14px",
                background: "#fffbeb",
                border: "1px solid #fde68a",
                borderRadius: 10,
                animation: `fadeSlide 0.3s ease ${i * 0.02}s both`,
              }}
            >
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#d97706", marginTop: 5, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: "#92400e", lineHeight: 1.55 }}>{m.text}</div>
                <div style={{ fontSize: 10, color: "#a16207", marginTop: 3 }}>{m.ts}</div>
              </div>
            </div>
          );
        }

        const isDispatcher = m.from === "dispatcher";
        const isDriver = m.from.startsWith("D");
        const isSys = m.from === "sys";

        if (isSys) return null; // handled as alerts above (non-alert sys messages skipped)

        return (
          <div
            key={m.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: isDispatcher ? "flex-end" : "flex-start",
              gap: 3,
              animation: `fadeSlide 0.3s ease ${i * 0.02}s both`,
            }}
          >
            <div style={{ fontSize: 10, color: "#9ca3af", paddingLeft: isDriver ? 0 : 0, paddingRight: 0 }}>
              {formatFrom(m.from)}{m.to && m.to !== "sys" ? ` → ${m.to}` : ""}
            </div>
            <div style={{
              maxWidth: "78%",
              padding: "10px 14px",
              borderRadius: isDispatcher ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
              background: isDispatcher ? "#111827" : "#f3f4f6",
              color: isDispatcher ? "#fff" : "#111827",
              fontSize: 13,
              lineHeight: 1.6,
              fontFamily: "'DM Sans', sans-serif",
            }}>
              {m.text}
            </div>
            <div style={{ fontSize: 10, color: "#9ca3af" }}>{m.ts}</div>
          </div>
        );
      })}
      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
