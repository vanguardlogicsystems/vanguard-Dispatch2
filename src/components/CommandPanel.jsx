// components/CommandPanel.jsx
import { useState, useRef, useEffect } from "react";
import { DRIVERS, getStatusColor, getStatusBg, getStatusLabel } from "../data.js";

const QUICK_COMMANDS = [
  "@All report current status",
  "@Delayed update ETA",
  "@D12 confirm delivery status",
  "@D45 update location",
  "@D78 urgent — confirm position",
];

export default function CommandPanel({ onSend, selectedDriver, drivers }) {
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [logs, setLogs] = useState([
    { ts: "13:41", event: "Broadcast sent to all drivers" },
    { ts: "13:44", event: "D45 flagged — no response 15min" },
    { ts: "13:55", event: "D78 flagged — no response 30min" },
    { ts: "14:02", event: "D89 reported delay — N3 congestion" },
    { ts: "14:06", event: "Inactivity alert queued for D78" },
  ]);
  const inputRef = useRef(null);

  // Autocomplete suggestions
  const suggestions = input.startsWith("@")
    ? [...DRIVERS.map(d => `@${d.id}`), "@All", "@Delayed"].filter(s =>
        s.toLowerCase().startsWith(input.split(" ")[0].toLowerCase()) && s !== input.split(" ")[0]
      )
    : [];

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    onSend(trimmed);
    const now = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
    setLogs(prev => [...prev, { ts: now, event: `Command sent: "${trimmed.slice(0, 40)}${trimmed.length > 40 ? "…" : ""}"` }]);
    setInput("");
    setShowSuggestions(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
    if (e.key === "Escape") setShowSuggestions(false);
  };

  const applySuggestion = (s) => {
    const parts = input.split(" ");
    parts[0] = s;
    setInput(parts.join(" ") + " ");
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const d = drivers.find(x => x.id === selectedDriver);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 0 }}>

      {/* Selected driver detail */}
      {d && (
        <div style={{
          padding: "16px 20px",
          borderBottom: "1px solid #f3f4f6",
          background: getStatusBg(d.status),
          animation: "fadeIn 0.2s ease",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 9,
              background: "#fff", border: "1.5px solid #e5e7eb",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, color: "#374151",
              fontFamily: "'DM Mono', monospace",
            }}>{d.id}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{d.name}</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>{d.route} · {d.load}</div>
            </div>
            <div style={{
              marginLeft: "auto",
              fontSize: 11, fontWeight: 600,
              color: getStatusColor(d.status),
              background: "#fff",
              border: `1px solid ${getStatusColor(d.status)}22`,
              padding: "3px 10px", borderRadius: 20,
            }}>
              {getStatusLabel(d.status)}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[["Last seen", d.lastSeen], ["ETA", d.eta], ["Response rate", `${d.response}%`]].map(([k, v]) => (
              <div key={k} style={{ background: "#fff", borderRadius: 8, padding: "8px 12px", border: "1px solid #e5e7eb" }}>
                <div style={{ fontSize: 10, color: "#9ca3af", marginBottom: 2 }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick commands */}
      <div style={{ padding: "14px 20px", borderBottom: "1px solid #f3f4f6" }}>
        <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>Quick commands</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {QUICK_COMMANDS.slice(0, 4).map(q => (
            <button key={q} onClick={() => setInput(q)}
              style={{
                textAlign: "left", padding: "8px 12px", borderRadius: 8,
                border: "1px solid #e5e7eb", background: "#f9fafb",
                fontSize: 12, color: "#374151", cursor: "pointer",
                fontFamily: "'DM Mono', monospace", letterSpacing: "-0.02em",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#eff6ff"; e.currentTarget.style.borderColor = "#bfdbfe"; e.currentTarget.style.color = "#1d4ed8"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#f9fafb"; e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "#374151"; }}>
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Command input */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid #f3f4f6", position: "relative" }}>
        <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>Send instruction</div>
        <div style={{ position: "relative" }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => { setInput(e.target.value); setShowSuggestions(e.target.value.startsWith("@")); }}
            onKeyDown={handleKeyDown}
            placeholder={"@D12 confirm delivery status\n@All report current status\n@Delayed update ETA"}
            rows={3}
            style={{
              width: "100%", padding: "12px 14px",
              fontSize: 13, color: "#111827",
              fontFamily: "'DM Mono', monospace",
              border: "1.5px solid #e5e7eb",
              borderRadius: 10, outline: "none",
              resize: "none", lineHeight: 1.6,
              background: "#fafafa",
              transition: "border-color 0.15s",
            }}
            onFocus={e => e.target.style.borderColor = "#2563eb"}
            onBlur={e => e.target.style.borderColor = "#e5e7eb"}
          />
          {/* Autocomplete dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div style={{
              position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
              background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8,
              boxShadow: "0 4px 16px rgba(0,0,0,0.08)", zIndex: 20,
              overflow: "hidden",
            }}>
              {suggestions.slice(0, 6).map(s => (
                <div key={s} onMouseDown={() => applySuggestion(s)}
                  style={{ padding: "9px 14px", fontSize: 12, color: "#374151", cursor: "pointer", fontFamily: "'DM Mono', monospace", borderBottom: "1px solid #f9fafb" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#eff6ff"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  {s}
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
          <span style={{ fontSize: 11, color: "#9ca3af" }}>Enter to send · @ to target driver</span>
          <button onClick={handleSend} disabled={!input.trim()}
            style={{
              padding: "9px 22px", borderRadius: 8, fontSize: 13, fontWeight: 600,
              background: input.trim() ? "#111827" : "#f3f4f6",
              color: input.trim() ? "#fff" : "#9ca3af",
              border: "none", cursor: input.trim() ? "pointer" : "not-allowed",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.15s",
            }}>
            Send
          </button>
        </div>
      </div>

      {/* Activity log */}
      <div style={{ flex: 1, padding: "14px 20px", overflowY: "auto" }}>
        <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>Activity log</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[...logs].reverse().map((l, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "6px 0", borderBottom: "1px solid #f9fafb" }}>
              <span style={{ fontSize: 10, color: "#9ca3af", fontFamily: "'DM Mono', monospace", flexShrink: 0, paddingTop: 1 }}>{l.ts}</span>
              <span style={{ fontSize: 12, color: "#374151", lineHeight: 1.5 }}>{l.event}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}}`}</style>
    </div>
  );
}
