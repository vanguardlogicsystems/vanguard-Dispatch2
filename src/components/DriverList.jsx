// components/DriverList.jsx
import { getStatusColor, getStatusBg, getStatusLabel } from "../data.js";

export default function DriverList({ drivers, selectedId, onSelect }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "14px 20px", borderBottom: "1px solid #f3f4f6" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Drivers — {drivers.length} total
        </div>
      </div>
      <div style={{ overflowY: "auto", flex: 1 }}>
        {drivers.map(d => {
          const isSelected = selectedId === d.id;
          const sc = getStatusColor(d.status);
          const sb = getStatusBg(d.status);
          return (
            <div
              key={d.id}
              onClick={() => onSelect(d.id)}
              style={{
                padding: "14px 20px",
                cursor: "pointer",
                borderBottom: "1px solid #f9fafb",
                background: isSelected ? "#f8faff" : "transparent",
                borderLeft: `3px solid ${isSelected ? "#2563eb" : "transparent"}`,
                transition: "all 0.15s ease",
              }}
              onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "#f9fafb"; }}
              onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                {/* Driver ID badge */}
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: isSelected ? "#eff6ff" : "#f3f4f6",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 10, fontWeight: 700,
                  color: isSelected ? "#2563eb" : "#374151",
                  flexShrink: 0,
                  fontFamily: "'DM Mono', monospace",
                  transition: "all 0.15s",
                }}>
                  {d.id}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", marginBottom: 1 }}>{d.name}</div>
                  <div style={{ fontSize: 11, color: "#6b7280", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.route}</div>
                </div>
                {/* Status dot */}
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: sc, flexShrink: 0,
                  animation: d.status === "active" ? "pulse 2s infinite" : d.status === "no-response" ? "blinkRed 1.5s infinite" : "none",
                }} />
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: 42 }}>
                <span style={{
                  fontSize: 10, fontWeight: 600, color: sc,
                  background: sb, padding: "2px 8px", borderRadius: 20,
                }}>
                  {getStatusLabel(d.status)}
                </span>
                <span style={{ fontSize: 10, color: "#9ca3af" }}>{d.lastSeen}</span>
              </div>
              {d.status === "delayed" && (
                <div style={{ paddingLeft: 42, marginTop: 4 }}>
                  <div style={{ fontSize: 11, color: "#d97706", fontWeight: 500 }}>ETA revised → {d.eta}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes blinkRed { 0%,100%{opacity:1;background:#dc2626} 50%{opacity:0.5;background:#fca5a5} }
      `}</style>
    </div>
  );
}
