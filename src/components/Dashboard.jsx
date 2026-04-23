// Dashboard.jsx — Vanguard Dispatch
// Clean 3-part layout: header / (communication hub | AI dispatch panel)
import { useState, useCallback, useRef, useEffect } from "react";
import {
  DRIVERS, INITIAL_MESSAGES, AUTO_RESPONSES, parseCommand,
  getStatusColor, getStatusBg, getStatusLabel
} from "../data.js";
import Footer from "./Footer.jsx";
import logo from "../assets/logo.png";

// ── Shared helpers ─────────────────────────────────────────────────────────────
function nowTime() {
  return new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
}

// ── Status dot ────────────────────────────────────────────────────────────────
function StatusDot({ status, size = 8 }) {
  const color = getStatusColor(status);
  const anim =
    status === "active"      ? "activePulse 2.4s ease-in-out infinite" :
    status === "no-response" ? "noRespBlink 1.6s ease-in-out infinite" : "none";
  return (
    <span style={{
      display: "inline-block", width: size, height: size,
      borderRadius: "50%", background: color,
      flexShrink: 0, animation: anim,
    }} />
  );
}

// ── Driver row in the list ─────────────────────────────────────────────────────
function DriverRow({ driver, selected, onClick }) {
  const sc = getStatusColor(driver.status);
  const sb = getStatusBg(driver.status);
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "10px 16px",
        cursor: "pointer",
        background: selected ? "#f0f5ff" : "transparent",
        borderLeft: `3px solid ${selected ? "#2563eb" : "transparent"}`,
        borderBottom: "1px solid #f3f4f6",
        transition: "background 0.12s, border-color 0.12s",
      }}
      onMouseEnter={e => { if (!selected) e.currentTarget.style.background = "#f9fafb"; }}
      onMouseLeave={e => { if (!selected) e.currentTarget.style.background = "transparent"; }}
    >
      {/* ID badge */}
      <div style={{
        width: 34, height: 34, borderRadius: 8, flexShrink: 0,
        background: selected ? "#e0eaff" : "#f3f4f6",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 10, fontWeight: 700, color: selected ? "#1d4ed8" : "#374151",
        fontFamily: "'DM Mono', monospace", letterSpacing: "0.02em",
        transition: "all 0.12s",
      }}>
        {driver.id}
      </div>
      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", lineHeight: 1.3 }}>{driver.name}</div>
        <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{driver.route}</div>
      </div>
      {/* Status */}
      <StatusDot status={driver.status} size={8} />
    </div>
  );
}

// ── Message bubble ─────────────────────────────────────────────────────────────
function MessageBubble({ msg, index }) {
  const isDispatcher = msg.from === "dispatcher";
  const isDriver     = msg.from.startsWith("D");
  const isAlert      = msg.isAlert;

  if (isAlert) {
    return (
      <div style={{
        padding: "10px 14px",
        background: "#fffbeb", border: "1px solid #fde68a",
        borderRadius: 8, margin: "0 0 4px 0",
        animation: `msgIn 0.25s ease ${index * 0.015}s both`,
      }}>
        <span style={{ fontSize: 12, color: "#92400e", lineHeight: 1.55 }}>{msg.text}</span>
        <div style={{ fontSize: 10, color: "#a16207", marginTop: 4 }}>{msg.ts}</div>
      </div>
    );
  }

  if (!isDispatcher && !isDriver) return null;

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: isDispatcher ? "flex-end" : "flex-start",
      marginBottom: 12,
      animation: `msgIn 0.25s ease ${index * 0.015}s both`,
    }}>
      <div style={{
        fontSize: 10, color: "#9ca3af", marginBottom: 4,
        fontFamily: "'DM Mono', monospace",
      }}>
        {isDispatcher ? `Dispatcher → ${msg.to}` : msg.from}
      </div>
      <div style={{
        maxWidth: "76%", padding: "10px 14px",
        borderRadius: isDispatcher ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
        background: isDispatcher ? "#111827" : "#f3f4f6",
        color: isDispatcher ? "#fff" : "#111827",
        fontSize: 13, lineHeight: 1.6,
        fontFamily: "'DM Sans', sans-serif",
      }}>
        {msg.text}
      </div>
      <div style={{ fontSize: 10, color: "#9ca3af", marginTop: 4 }}>{msg.ts}</div>
    </div>
  );
}

// ── Communication Hub (left 62%) ───────────────────────────────────────────────
function CommunicationHub({ drivers, messages, selectedDriver, onSelectDriver, msgFilter, onFilterChange }) {
  const feedRef = useRef(null);

  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [messages]);

  const visibleMsgs = msgFilter === "All"
    ? messages
    : messages.filter(m => m.to === msgFilter || m.from === msgFilter || m.isAlert);

  const noRespDrivers = drivers.filter(d => d.status === "no-response");

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      height: "100%", overflow: "hidden",
    }}>
      {/* Section header */}
      <div style={{
        padding: "18px 24px 14px",
        borderBottom: "1px solid #f0f0f0",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", letterSpacing: "-0.01em" }}>Communication Hub</div>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>{drivers.length} drivers · {messages.length} messages</div>
          </div>
          {noRespDrivers.length > 0 && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {noRespDrivers.map(d => (
                <span key={d.id} style={{
                  fontSize: 10, fontWeight: 700, color: "#dc2626",
                  background: "#fef2f2", border: "1px solid #fecaca",
                  padding: "3px 9px", borderRadius: 20,
                  animation: "alertBlink 1.6s ease-in-out infinite",
                  fontFamily: "'DM Mono', monospace",
                }}>
                  {d.id} ⚠
                </span>
              ))}
            </div>
          )}
        </div>
        {/* Filter tabs */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["All", ...drivers.slice(0, 6).map(d => d.id)].map(f => (
            <button key={f} onClick={() => onFilterChange(f)}
              style={{
                padding: "5px 12px", borderRadius: 20, fontSize: 11,
                fontWeight: 600, cursor: "pointer",
                background: msgFilter === f ? "#111827" : "#f3f4f6",
                color: msgFilter === f ? "#fff" : "#6b7280",
                border: "none", fontFamily: "'DM Mono', monospace",
                transition: "all 0.12s",
              }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Body: driver list + feed side by side */}
      <div style={{
        display: "grid", gridTemplateColumns: "220px 1fr",
        flex: 1, overflow: "hidden",
      }}>
        {/* Driver list */}
        <div style={{
          borderRight: "1px solid #f0f0f0",
          overflowY: "auto",
          background: "#fafafa",
        }}>
          <div style={{ padding: "12px 16px 8px", borderBottom: "1px solid #f0f0f0" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em" }}>
              Drivers ({drivers.length})
            </div>
          </div>
          {drivers.map(d => (
            <DriverRow
              key={d.id}
              driver={d}
              selected={selectedDriver === d.id}
              onClick={() => { onSelectDriver(d.id); onFilterChange(d.id); }}
            />
          ))}
        </div>

        {/* Message feed */}
        <div style={{
          display: "flex", flexDirection: "column",
          overflow: "hidden", background: "#fff",
        }}>
          <div ref={feedRef} style={{
            flex: 1, overflowY: "auto",
            padding: "20px 24px",
          }}>
            {visibleMsgs.length === 0 && (
              <div style={{ textAlign: "center", color: "#9ca3af", fontSize: 13, marginTop: 48 }}>
                No messages for {msgFilter}
              </div>
            )}
            {visibleMsgs.map((m, i) => (
              <MessageBubble key={m.id} msg={m} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── AI Dispatch Panel (right 38%) ──────────────────────────────────────────────
function DispatchPanel({ onSend, selectedDriver, drivers }) {
  const [input, setInput]           = useState("");
  const [showAuto, setShowAuto]     = useState(false);
  const [activityLog, setActivityLog] = useState([
    { ts: "13:41", event: "Broadcast sent to all drivers" },
    { ts: "13:46", event: "D02 flagged — no response 18min" },
    { ts: "13:55", event: "D03 flagged — no response 34min" },
    { ts: "14:02", event: "D06 reported delay — N3 congestion" },
    { ts: "14:05", event: "D09 inactivity alert raised" },
    { ts: "14:08", event: "D14 escalation recommended" },
  ]);
  const inputRef = useRef(null);

  const d = drivers.find(x => x.id === selectedDriver);

  const QUICK = [
    `@${selectedDriver || "D01"} confirm delivery status`,
    "@All report current status",
    "@Delayed update ETA",
    `@${selectedDriver || "D01"} update location`,
  ];

  const allTags = [...drivers.map(dr => `@${dr.id}`), "@All", "@Delayed"];
  const suggestions = input.startsWith("@")
    ? allTags.filter(s => s.toLowerCase().startsWith(input.split(" ")[0].toLowerCase()) && s !== input.split(" ")[0])
    : [];

  const doSend = () => {
    if (!input.trim()) return;
    onSend(input.trim());
    const ts = nowTime();
    setActivityLog(prev => [...prev.slice(-9), { ts, event: `Sent: "${input.trim().slice(0, 45)}${input.trim().length > 45 ? "…" : ""}"` }]);
    setInput(""); setShowAuto(false);
  };

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      height: "100%", padding: "20px",
      gap: 20, overflowY: "auto",
    }}>

      {/* Section title */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", letterSpacing: "-0.01em" }}>AI Dispatch Panel</div>
        <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>Route commands · Track responses</div>
      </div>

      {/* Selected driver card */}
      {d && (
        <div style={{
          padding: "14px 16px",
          background: getStatusBg(d.status),
          border: `1px solid ${getStatusColor(d.status)}30`,
          borderRadius: 10,
          animation: "fadeInUp 0.2s ease",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: "#fff", border: "1px solid #e5e7eb",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 10, fontWeight: 700, color: "#374151",
              fontFamily: "'DM Mono', monospace", flexShrink: 0,
            }}>{d.id}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{d.name}</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>{d.load}</div>
            </div>
            <span style={{
              fontSize: 10, fontWeight: 700,
              color: getStatusColor(d.status),
              background: "#fff",
              border: `1px solid ${getStatusColor(d.status)}40`,
              padding: "2px 9px", borderRadius: 20,
            }}>
              {getStatusLabel(d.status)}
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[["Last seen", d.lastSeen], ["ETA", d.eta], ["Response", `${d.response}%`]].map(([k, v]) => (
              <div key={k} style={{ background: "#fff", borderRadius: 7, padding: "8px 10px", border: "1px solid #e5e7eb" }}>
                <div style={{ fontSize: 9, color: "#9ca3af", marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.05em" }}>{k}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#111827" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Command input */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>
          Send instruction
        </div>
        <div style={{ position: "relative" }}>
          <textarea
            ref={inputRef}
            value={input}
            rows={4}
            placeholder={"@D01 confirm delivery status\n@All report current status\n@Delayed update ETA"}
            onChange={e => { setInput(e.target.value); setShowAuto(e.target.value.startsWith("@")); }}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); doSend(); } }}
            style={{
              width: "100%", padding: "12px 14px",
              fontSize: 13, color: "#111827",
              fontFamily: "'DM Mono', monospace", lineHeight: 1.65,
              border: "1.5px solid #e5e7eb", borderRadius: 10,
              outline: "none", resize: "none", background: "#fafafa",
              transition: "border-color 0.15s",
            }}
            onFocus={e => e.target.style.borderColor = "#2563eb"}
            onBlur={e => e.target.style.borderColor = "#e5e7eb"}
          />
          {showAuto && suggestions.length > 0 && (
            <div style={{
              position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
              background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8,
              boxShadow: "0 4px 16px rgba(0,0,0,0.08)", zIndex: 30, overflow: "hidden",
            }}>
              {suggestions.slice(0, 7).map(s => (
                <div key={s}
                  onMouseDown={() => { const p = input.split(" "); p[0] = s; setInput(p.join(" ") + " "); setShowAuto(false); inputRef.current?.focus(); }}
                  style={{ padding: "9px 14px", fontSize: 12, color: "#374151", cursor: "pointer", fontFamily: "'DM Mono', monospace", borderBottom: "1px solid #f9fafb" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#eff6ff"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  {s}
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
          <span style={{ fontSize: 11, color: "#9ca3af" }}>Enter to send · @ to target</span>
          <button onClick={doSend} disabled={!input.trim()}
            style={{
              padding: "9px 22px", borderRadius: 8, fontSize: 13, fontWeight: 600,
              background: input.trim() ? "#111827" : "#f3f4f6",
              color: input.trim() ? "#fff" : "#9ca3af",
              border: "none", cursor: input.trim() ? "pointer" : "not-allowed",
              fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
            }}
            onMouseEnter={e => { if (input.trim()) e.currentTarget.style.background = "#1f2937"; }}
            onMouseLeave={e => { if (input.trim()) e.currentTarget.style.background = "#111827"; }}>
            Send
          </button>
        </div>
      </div>

      {/* Quick commands */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>
          Quick commands
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {QUICK.map(q => (
            <button key={q} onClick={() => setInput(q)}
              style={{
                textAlign: "left", padding: "9px 12px", borderRadius: 8,
                border: "1px solid #e5e7eb", background: "#f9fafb",
                fontSize: 12, color: "#374151", cursor: "pointer",
                fontFamily: "'DM Mono', monospace",
                transition: "all 0.12s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#eff6ff"; e.currentTarget.style.borderColor = "#bfdbfe"; e.currentTarget.style.color = "#1d4ed8"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#f9fafb"; e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "#374151"; }}>
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Activity log */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>
          Activity log
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {[...activityLog].reverse().map((l, i) => (
            <div key={i} style={{
              display: "flex", gap: 10, alignItems: "flex-start",
              padding: "7px 0", borderBottom: "1px solid #f3f4f6",
            }}>
              <span style={{ fontSize: 10, color: "#9ca3af", fontFamily: "'DM Mono', monospace", flexShrink: 0, paddingTop: 1, minWidth: 36 }}>{l.ts}</span>
              <span style={{ fontSize: 12, color: "#374151", lineHeight: 1.5 }}>{l.event}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Header metrics bar ─────────────────────────────────────────────────────────
function HeaderMetrics({ drivers, pendingCount }) {
  const active     = drivers.filter(d => d.status === "active").length;
  const delayed    = drivers.filter(d => d.status === "delayed").length;
  const noResponse = drivers.filter(d => d.status === "no-response").length;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
      {[
        { label: "Active",      value: active,      color: "#16a34a" },
        { label: "Delayed",     value: delayed,      color: "#d97706" },
        { label: "No Response", value: noResponse,   color: "#dc2626" },
        { label: "Pending",     value: pendingCount, color: "#2563eb" },
      ].map(m => (
        <div key={m.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: m.color, lineHeight: 1 }}>{m.value}</span>
          <span style={{ fontSize: 11, color: "#9ca3af" }}>{m.label}</span>
        </div>
      ))}
    </div>
  );
}

// ── Root Dashboard ─────────────────────────────────────────────────────────────
export default function Dashboard({ onGoHome }) {
  const [drivers,        setDrivers]        = useState(DRIVERS.map(d => ({ ...d })));
  const [messages,       setMessages]       = useState([...INITIAL_MESSAGES]);
  const [selectedDriver, setSelectedDriver] = useState("D01");
  const [msgFilter,      setMsgFilter]      = useState("All");
  const [nextId,         setNextId]         = useState(200);

  const pendingCount = messages.filter(m => !m.read && m.from === "dispatcher").length;

  const handleSend = useCallback((text) => {
    const parsed = parseCommand(text);
    const ts = nowTime();
    setMessages(prev => [...prev, { id: nextId, from: "dispatcher", to: parsed.target, text, ts, read: false }]);
    setNextId(n => n + 1);

    const responding =
      parsed.target === "All"     ? drivers.filter(d => d.status === "active") :
      parsed.target === "Delayed" ? drivers.filter(d => d.status === "delayed") :
      drivers.filter(d => d.id === parsed.target);

    responding.forEach((d, i) => {
      const pool = AUTO_RESPONSES[d.id] || AUTO_RESPONSES.ALL;
      const reply = pool[Math.floor(Math.random() * pool.length)];
      setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now() + i, from: d.id, to: "sys", text: `${d.id} — ${reply}`, ts: nowTime(), read: false }]);
        if (d.status === "no-response") {
          setDrivers(prev => prev.map(dr => dr.id === d.id ? { ...dr, status: "active", lastSeen: "Just now" } : dr));
        }
      }, 1200 + i * 500 + Math.random() * 700);
    });

    if (parsed.target === "All") {
      setTimeout(() => {
        const nr = drivers.filter(d => d.status === "no-response");
        if (nr.length > 0) {
          setMessages(prev => [...prev, {
            id: Date.now() + 999,
            from: "sys", to: "sys",
            text: `⚠ ${nr.map(d => d.id).join(", ")} did not respond to broadcast`,
            ts: nowTime(), read: false, isAlert: true,
          }]);
        }
      }, 3500);
    }
  }, [drivers, nextId]);

  return (
    <div style={{
      height: "100vh", display: "flex", flexDirection: "column",
      background: "#f5f5f5",
      fontFamily: "'DM Sans', sans-serif",
      overflow: "hidden",
    }}>
      {/* ── TOP HEADER ───────────────────────────────────────────────────────── */}
      <header style={{
        height: 60, background: "#fff",
        borderBottom: "1px solid #e5e7eb",
        padding: "0 28px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0, zIndex: 10,
      }}>
        {/* Logo — identical placement to Vanguard OS */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img src={logo} alt="Vanguard" style={{ width: 36, height: 36, objectFit: "contain", display: "block", flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", letterSpacing: "-0.025em", lineHeight: 1.1 }}>Vanguard Dispatch</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 1 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#16a34a", animation: "livePulse 2.2s ease-in-out infinite" }} />
              <span style={{ fontSize: 10, color: "#9ca3af", fontWeight: 500 }}>Live</span>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <HeaderMetrics drivers={drivers} pendingCount={pendingCount} />

        {/* Nav actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button onClick={onGoHome}
            style={{ fontSize: 12, color: "#6b7280", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: "6px 0" }}>
            ← Home
          </button>
        </div>
      </header>

      {/* ── MAIN BODY ────────────────────────────────────────────────────────── */}
      <div style={{
        flex: 1, display: "grid",
        gridTemplateColumns: "62% 38%",
        gap: 16,
        padding: "16px",
        overflow: "hidden",
      }}>
        {/* LEFT — Communication Hub */}
        <div style={{
          background: "#fff",
          borderRadius: 12,
          border: "1px solid #e8e8e8",
          overflow: "hidden",
          display: "flex", flexDirection: "column",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        }}>
          <CommunicationHub
            drivers={drivers}
            messages={messages}
            selectedDriver={selectedDriver}
            onSelectDriver={setSelectedDriver}
            msgFilter={msgFilter}
            onFilterChange={setMsgFilter}
          />
        </div>

        {/* RIGHT — AI Dispatch Panel */}
        <div style={{
          background: "#fff",
          borderRadius: 12,
          border: "1px solid #e8e8e8",
          overflow: "hidden",
          display: "flex", flexDirection: "column",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        }}>
          <DispatchPanel
            onSend={handleSend}
            selectedDriver={selectedDriver}
            drivers={drivers}
          />
        </div>
      </div>

      <Footer />

      <style>{`
        @keyframes livePulse  { 0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(22,163,74,0.35)} 60%{box-shadow:0 0 0 5px rgba(22,163,74,0)} }
        @keyframes activePulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
        @keyframes noRespBlink { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes alertBlink  { 0%,100%{opacity:1} 50%{opacity:0.45} }
        @keyframes msgIn       { from{opacity:0;transform:translateY(5px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeInUp    { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:#e5e7eb;border-radius:4px}
        button,input,textarea{font-family:'DM Sans',sans-serif;}
      `}</style>
    </div>
  );
}
