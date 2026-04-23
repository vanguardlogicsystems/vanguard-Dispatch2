// components/MetricsBar.jsx
import { useEffect, useState } from "react";

export default function MetricsBar({ drivers, pendingCount }) {
  const active = drivers.filter(d => d.status === "active").length;
  const delayed = drivers.filter(d => d.status === "delayed").length;
  const noResponse = drivers.filter(d => d.status === "no-response").length;

  const [animated, setAnimated] = useState(false);
  useEffect(() => { setTimeout(() => setAnimated(true), 100); }, []);

  const metrics = [
    { label: "Active Drivers", value: active, color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
    { label: "Delayed", value: delayed, color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
    { label: "No Response", value: noResponse, color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
    { label: "Pending Messages", value: pendingCount, color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe" },
  ];

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 0,
      borderBottom: "1px solid #e5e7eb",
      background: "#fff",
    }}>
      {metrics.map((m, i) => (
        <div
          key={m.label}
          style={{
            padding: "16px 24px",
            borderRight: i < metrics.length - 1 ? "1px solid #e5e7eb" : "none",
            display: "flex",
            alignItems: "center",
            gap: 14,
            transition: "background 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.background = m.bg}
          onMouseLeave={e => e.currentTarget.style.background = "#fff"}
        >
          <div style={{
            width: 40, height: 40, borderRadius: 10,
            background: m.bg, border: `1px solid ${m.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}>
            <span style={{
              fontSize: 18, fontWeight: 700, color: m.color,
              transition: "all 0.4s",
              opacity: animated ? 1 : 0,
              transform: animated ? "translateY(0)" : "translateY(4px)",
            }}>
              {m.value}
            </span>
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 2 }}>{m.label}</div>
            <div style={{ fontSize: 11, color: m.color, fontWeight: 600 }}>
              {m.label === "Active Drivers" && active === drivers.length ? "All operational" :
               m.label === "No Response" && noResponse > 0 ? "Requires attention" :
               m.label === "Delayed" && delayed > 0 ? "Follow up needed" :
               m.label === "Pending Messages" && pendingCount > 0 ? "Awaiting reply" : "All clear"}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
