// components/LandingPage.jsx
import { useState, useEffect } from "react";
import Footer from "./Footer.jsx";
import logo from "../assets/logo.png";

// ── Minimal dashboard preview for hero ────────────────────────────────────────
function DashboardPreview() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 3000);
    return () => clearInterval(id);
  }, []);

  const drivers = [
    { id: "D12", name: "Marcus T.", status: "active", lastSeen: "2m ago" },
    { id: "D45", name: "Sarah M.", status: "delayed", lastSeen: "18m ago" },
    { id: "D78", name: "James K.", status: "no-response", lastSeen: "34m ago" },
    { id: "D23", name: "Thabo M.", status: "active", lastSeen: "1m ago" },
  ];
  const msgs = [
    { from: "Dispatcher", text: "@All report current status", ts: "13:50" },
    { from: "D12", text: "D12 — active. ETA 14:32.", ts: "13:51" },
    { from: "D23", text: "D23 — on route, all good.", ts: "13:51" },
    { from: "System", text: "⚠ D78 not responded — 34 minutes", ts: "13:55", alert: true },
  ];
  const sc = s => s === "active" ? "#16a34a" : s === "delayed" ? "#d97706" : "#dc2626";

  return (
    <div style={{
      border: "1px solid #e5e7eb",
      borderRadius: 16,
      overflow: "hidden",
      background: "#fff",
      boxShadow: "0 8px 40px rgba(0,0,0,0.06), 0 2px 12px rgba(0,0,0,0.04)",
      maxWidth: 780,
      margin: "0 auto",
    }}>
      {/* Preview top bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "10px 16px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#16a34a", animation: "previewPulse 2s infinite" }} />
        <span style={{ fontSize: 12, fontWeight: 700, color: "#111827", letterSpacing: "-0.02em" }}>Vanguard Dispatch</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 20 }}>
          {[{ l: "Active", v: 2, c: "#16a34a" }, { l: "Delayed", v: 1, c: "#d97706" }, { l: "No Response", v: 1, c: "#dc2626" }].map(m => (
            <div key={m.l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: m.c }}>{m.v}</span>
              <span style={{ fontSize: 10, color: "#9ca3af" }}>{m.l}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Preview body */}
      <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", minHeight: 280 }}>
        <div style={{ borderRight: "1px solid #f3f4f6", padding: "10px 0" }}>
          {drivers.map(d => (
            <div key={d.id} style={{ padding: "10px 14px", borderBottom: "1px solid #f9fafb", display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: sc(d.status), flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#111827", fontFamily: "'DM Mono', monospace" }}>{d.id}</div>
                <div style={{ fontSize: 10, color: "#9ca3af" }}>{d.lastSeen}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
          {msgs.map((m, i) => {
            if (m.alert) return (
              <div key={i} style={{ padding: "8px 12px", background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 8, fontSize: 11, color: "#92400e" }}>{m.text}</div>
            );
            const isDisp = m.from === "Dispatcher";
            return (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: isDisp ? "flex-end" : "flex-start", gap: 2 }}>
                <div style={{ maxWidth: "75%", background: isDisp ? "#111827" : "#f3f4f6", color: isDisp ? "#fff" : "#111827", padding: "8px 12px", borderRadius: isDisp ? "10px 10px 2px 10px" : "10px 10px 10px 2px", fontSize: 12 }}>{m.text}</div>
                <div style={{ fontSize: 10, color: "#9ca3af" }}>{m.from} · {m.ts}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Stat chip ─────────────────────────────────────────────────────────────────
function Stat({ value, label }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 36, fontWeight: 700, color: "#111827", letterSpacing: "-0.04em", lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 13, color: "#6b7280", marginTop: 6 }}>{label}</div>
    </div>
  );
}

// ── Form field ────────────────────────────────────────────────────────────────
function Field({ label, placeholder, textarea }) {
  const [focused, setFocused] = useState(false);
  const style = {
    width: "100%", padding: "12px 14px",
    fontSize: 14, color: "#111827",
    border: `1.5px solid ${focused ? "#111827" : "#e5e7eb"}`,
    borderRadius: 10, outline: "none",
    background: "#fafafa",
    transition: "border-color 0.15s",
    fontFamily: "'DM Sans', sans-serif",
    resize: textarea ? "vertical" : undefined,
  };
  return (
    <div>
      <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 7 }}>{label}</div>
      {textarea
        ? <textarea rows={3} placeholder={placeholder} style={style} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
        : <input type="text" placeholder={placeholder} style={style} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      }
    </div>
  );
}

// ── Main landing page ─────────────────────────────────────────────────────────
export default function LandingPage({ onOpenApp }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 60); }, []);

  const fadeIn = (delay = 0) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(18px)",
    transition: `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`,
  });

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#111827", background: "#fff", minHeight: "100vh" }}>

      {/* Nav */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(255,255,255,0.95)",
        borderBottom: "1px solid #e5e7eb",
        backdropFilter: "blur(8px)",
        padding: "0 48px", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img src={logo} alt="Vanguard" style={{ width: 36, height: 36, objectFit: "contain", display: "block", flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#111827", letterSpacing: "-0.025em", lineHeight: 1.1 }}>Vanguard Dispatch</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 1 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#16a34a" }} />
              <span style={{ fontSize: 10, color: "#9ca3af", fontWeight: 500 }}>Early Access</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {["How It Works", "Pricing", "Features"].map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} style={{ fontSize: 13, color: "#6b7280", textDecoration: "none" }}
              onMouseEnter={e => e.target.style.color = "#111827"} onMouseLeave={e => e.target.style.color = "#6b7280"}>
              {l}
            </a>
          ))}
          <button onClick={onOpenApp}
            style={{ padding: "9px 22px", background: "#111827", color: "#fff", border: "none", borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.15s" }}
            onMouseEnter={e => e.currentTarget.style.background = "#1f2937"}
            onMouseLeave={e => e.currentTarget.style.background = "#111827"}>
            Open Dashboard
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: "100px 48px 80px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ maxWidth: 680, marginBottom: 56 }}>
          <div style={{ ...fadeIn(0), display: "inline-flex", alignItems: "center", gap: 8, background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 20, padding: "5px 14px", marginBottom: 28 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#16a34a", animation: "heroGreen 2s infinite" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#15803d", textTransform: "uppercase", letterSpacing: "0.07em" }}>Early Access Open</span>
          </div>
          <h1 style={{ ...fadeIn(0.08), fontSize: 52, fontWeight: 700, color: "#111827", lineHeight: 1.08, letterSpacing: "-0.04em", marginBottom: 22 }}>
            Eliminate Dispatch Delays<br />
            <span style={{ color: "#9ca3af", fontWeight: 300 }}>Before They Cost You</span>
          </h1>
          <p style={{ ...fadeIn(0.16), fontSize: 18, color: "#4b5563", lineHeight: 1.75, marginBottom: 40, maxWidth: 540 }}>
            Vanguard Dispatch helps logistics companies track driver communication, reduce response delays, and improve operational visibility in real time.
          </p>
          <div style={{ ...fadeIn(0.22), display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => document.getElementById("early-access")?.scrollIntoView({ behavior: "smooth" })}
              style={{ padding: "14px 32px", background: "#111827", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", letterSpacing: "-0.01em" }}
              onMouseEnter={e => { e.currentTarget.style.background = "#1f2937"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#111827"; e.currentTarget.style.transform = "translateY(0)"; }}>
              Request Early Access
            </button>
            <button onClick={onOpenApp}
              style={{ padding: "14px 32px", background: "#fff", color: "#111827", border: "1.5px solid #e5e7eb", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#111827"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.transform = "translateY(0)"; }}>
              See How It Works →
            </button>
          </div>
        </div>
        <div style={fadeIn(0.28)}>
          <DashboardPreview />
        </div>
      </section>

      {/* Stats */}
      <section style={{ borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb", padding: "52px 48px" }}>
        <div style={{ maxWidth: 780, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 0 }}>
          {[["34min", "Average undetected delay without Vanguard"], ["18%", "Average improvement in driver response time"], ["100%", "Communication visibility across your fleet"]].map(([v, l], i) => (
            <div key={v} style={{ textAlign: "center", padding: "0 32px", borderRight: i < 2 ? "1px solid #e5e7eb" : "none" }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: "#111827", letterSpacing: "-0.04em" }}>{v}</div>
              <div style={{ fontSize: 13, color: "#6b7280", marginTop: 8, lineHeight: 1.5 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section style={{ padding: "88px 48px", background: "#f9fafb" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ maxWidth: 520, marginBottom: 52 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>The Problem</div>
            <h2 style={{ fontSize: 34, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: 16 }}>
              Dispatch Communication Breakdowns Are Slowing Your Operations
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
            {[
              ["Drivers not responding on time", "Delayed acknowledgements create cascading operational issues that compound throughout the day."],
              ["Constant phone calls and confusion", "Dispatchers spend hours chasing drivers instead of managing operations."],
              ["No visibility on delays or updates", "Without a central communication log, issues are invisible until they become critical."],
              ["Missed deliveries due to poor coordination", "Incomplete information between dispatch and drivers leads to preventable failures."],
            ].map(([t, d]) => (
              <div key={t} style={{
                background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "24px 26px",
                transition: "box-shadow 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#dc2626", marginBottom: 14 }} />
                <div style={{ fontSize: 15, fontWeight: 600, color: "#111827", marginBottom: 10 }}>{t}</div>
                <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" style={{ padding: "88px 48px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>How It Works</div>
            <h2 style={{ fontSize: 32, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em" }}>Three steps to full operational clarity</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {[
              ["01", "Drivers respond via SMS, WhatsApp, or web", "Drivers use whatever channel they already have — no new apps required on their end."],
              ["02", "System tracks responses and delays in real time", "Every message, every silence, every delay is logged and flagged automatically as it happens."],
              ["03", "Dashboard updates instantly with operational status", "Dispatchers see the full picture in one place — who responded, who's delayed, who needs attention."],
            ].map(([n, t, d]) => (
              <div key={n} style={{ padding: "28px 26px", border: "1px solid #e5e7eb", borderRadius: 12, background: "#fff" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", fontFamily: "'DM Mono', monospace", marginBottom: 18 }}>{n}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#111827", marginBottom: 12, lineHeight: 1.4 }}>{t}</div>
                <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: "88px 48px", background: "#f9fafb", borderTop: "1px solid #e5e7eb" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Core Features</div>
            <h2 style={{ fontSize: 32, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em" }}>Built for dispatch operations</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
            {[
              ["Real-Time Driver Response Tracking", "See every response — and every silence — as it happens. No manual follow-up."],
              ["Delay Detection System", "Automated inactivity alerts surface delays the moment they occur, not after the fact."],
              ["Centralised Communication Hub", "All dispatcher-to-driver communication in one log. No more disconnected channels."],
              ["Live Operational Visibility Dashboard", "Full fleet status at a glance — active, delayed, or non-responsive drivers tracked in real time."],
            ].map(([t, d]) => (
              <div key={t} style={{
                background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "26px 28px",
                display: "flex", gap: 18, alignItems: "flex-start",
                transition: "box-shadow 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#16a34a", marginTop: 6, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "#111827", marginBottom: 8 }}>{t}</div>
                  <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section style={{ padding: "80px 48px", borderTop: "1px solid #e5e7eb" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Integrations</div>
          <h2 style={{ fontSize: 28, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em", marginBottom: 14 }}>
            Built Seamlessly Into Existing Communication Systems
          </h2>
          <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 44, lineHeight: 1.7 }}>
            Drivers keep using the tools they already have. Vanguard Dispatch works with your existing communication infrastructure.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            {[
              ["WA", "WhatsApp", "#16a34a"],
              ["SMS", "SMS", "#2563eb"],
              ["✉", "Email", "#7c3aed"],
            ].map(([icon, label, color]) => (
              <div key={label} style={{
                padding: "16px 28px", border: "1px solid #e5e7eb", borderRadius: 12,
                background: "#fff", display: "flex", alignItems: "center", gap: 12,
                minWidth: 160,
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color }}>
                  {icon}
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vanguard V2 — Future features (locked) */}
      <section style={{ padding: "80px 48px", background: "#f9fafb", borderTop: "1px solid #e5e7eb" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Roadmap</div>
            <h2 style={{ fontSize: 28, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em", marginBottom: 10 }}>Expanding Beyond Dispatch Intelligence</h2>
            <p style={{ fontSize: 13, color: "#9ca3af" }}>Vanguard V2 · Limited rollout in progress · Early access partners prioritized</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {[
              ["Advanced Routing Optimization", "AI-driven route planning that adapts in real time to traffic, delays, and driver positions."],
              ["Predictive Delay Detection", "Machine learning models that flag high-risk deliveries before they become delays."],
              ["Logistics Intelligence Dashboard", "Full operational analytics — trends, performance scoring, and automated recommendations."],
            ].map(([t, d]) => (
              <div key={t} style={{
                padding: "24px 22px", border: "1px solid #e5e7eb", borderRadius: 12,
                background: "#fff", filter: "blur(0px)", position: "relative", overflow: "hidden",
                opacity: 0.6,
              }}>
                {/* Locked overlay */}
                <div style={{
                  position: "absolute", inset: 0, background: "rgba(249,250,251,0.6)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  backdropFilter: "blur(1px)",
                }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", marginBottom: 4, background: "#f3f4f6", padding: "4px 12px", borderRadius: 20, display: "inline-block", letterSpacing: "0.06em" }}>
                      VANGUARD V2
                    </div>
                    <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 4 }}>Limited rollout</div>
                  </div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 8 }}>{t}</div>
                <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7 }}>{d}</div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 28, fontSize: 13, color: "#9ca3af" }}>
            Included in Vanguard V2 · Early access partners prioritized
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: "88px 48px", borderTop: "1px solid #e5e7eb" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Pricing</div>
            <h2 style={{ fontSize: 32, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em" }}>Simple, transparent pilot pricing</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {/* Main tier */}
            <div style={{ background: "#111827", border: "2px solid #111827", borderRadius: 16, padding: "36px 32px" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Vanguard Dispatch</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#fff", marginBottom: 20 }}>Early Access Pilot</div>
              <div style={{ marginBottom: 6 }}>
                <span style={{ fontSize: 36, fontWeight: 700, color: "#fff", letterSpacing: "-0.04em" }}>R1,500</span>
                <span style={{ fontSize: 14, color: "#6b7280", marginLeft: 6 }}>– R4,000 /month</span>
              </div>
              <div style={{ height: 1, background: "#1f2937", margin: "24px 0" }} />
              {["Communication tracking", "Delay alerts", "Dispatch dashboard", "Core automation"].map(f => (
                <div key={f} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#374151", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#16a34a" }} />
                  </div>
                  <span style={{ fontSize: 13, color: "#d1d5db" }}>{f}</span>
                </div>
              ))}
              <div style={{ background: "#1a1f2e", border: "1px solid #374151", borderRadius: 9, padding: "14px 16px", marginTop: 20, marginBottom: 24 }}>
                <div style={{ fontSize: 12, color: "#9ca3af", lineHeight: 1.6 }}>
                  Early pilot pricing for initial logistics partners while the system is refined through real-world operational feedback.
                </div>
              </div>
              <button onClick={() => document.getElementById("early-access")?.scrollIntoView({ behavior: "smooth" })}
                style={{ width: "100%", padding: "14px", background: "#fff", color: "#111827", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = "#f9fafb"}
                onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
                Request Early Access
              </button>
            </div>
            {/* V2 tier */}
            <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 16, padding: "36px 32px", opacity: 0.75 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.08em" }}>Vanguard V2</div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#6b7280", background: "#e5e7eb", padding: "2px 10px", borderRadius: 20, letterSpacing: "0.06em" }}>FUTURE</div>
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#374151", marginBottom: 20 }}>Limited Access</div>
              <div style={{ marginBottom: 6 }}>
                <span style={{ fontSize: 30, fontWeight: 700, color: "#374151", letterSpacing: "-0.04em" }}>—</span>
              </div>
              <div style={{ height: 1, background: "#e5e7eb", margin: "24px 0" }} />
              {["Advanced automation", "Predictive intelligence", "Optimization systems"].map(f => (
                <div key={f} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#f3f4f6", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#d1d5db" }} />
                  </div>
                  <span style={{ fontSize: 13, color: "#9ca3af" }}>{f}</span>
                </div>
              ))}
              <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 9, padding: "14px 16px", marginTop: 20, marginBottom: 24 }}>
                <div style={{ fontSize: 12, color: "#9ca3af", lineHeight: 1.6 }}>
                  Vanguard V2 is currently in limited rollout and available only to selected partners.
                </div>
              </div>
              <button disabled style={{ width: "100%", padding: "14px", background: "#e5e7eb", color: "#9ca3af", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "not-allowed" }}>
                Limited Rollout Only
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Early access form */}
      <section id="early-access" style={{ padding: "88px 48px", background: "#f9fafb", borderTop: "1px solid #e5e7eb" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <h2 style={{ fontSize: 30, fontWeight: 700, color: "#111827", letterSpacing: "-0.03em", marginBottom: 12 }}>
              Get Early Access to Vanguard Dispatch
            </h2>
            <p style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7 }}>
              We're onboarding a limited number of logistics operations for our early access pilot. Tell us about your operation.
            </p>
          </div>
          {formSubmitted ? (
            <div style={{
              background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 14,
              padding: "36px 32px", textAlign: "center",
              animation: "fadeIn 0.4s ease",
            }}>
              <div style={{ fontSize: 32, marginBottom: 16 }}>✓</div>
              <div style={{ fontSize: 17, fontWeight: 600, color: "#111827", marginBottom: 10 }}>Application received</div>
              <div style={{ fontSize: 14, color: "#6b7280", lineHeight: 1.7 }}>We'll review your submission and be in touch within 2 business days to discuss early access.</div>
            </div>
          ) : (
            <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 14, padding: "36px 32px", display: "flex", flexDirection: "column", gap: 18 }}>
              <Field label="Full Name" placeholder="John Smith" />
              <Field label="Company" placeholder="Acme Logistics" />
              <Field label="Your Role" placeholder="Operations Manager" />
              <Field label="Biggest dispatch challenge" placeholder="Describe the main communication or delay issue you face..." textarea />
              <button onClick={() => setFormSubmitted(true)}
                style={{ padding: "14px", background: "#111827", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", marginTop: 6, transition: "all 0.15s", letterSpacing: "-0.01em" }}
                onMouseEnter={e => { e.currentTarget.style.background = "#1f2937"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#111827"; e.currentTarget.style.transform = "translateY(0)"; }}>
                Submit Application
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes heroGreen{0%,100%{opacity:1}50%{opacity:0.4}}
        @keyframes previewPulse{0%,100%{opacity:1}50%{opacity:0.4}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        *{box-sizing:border-box;margin:0;padding:0;}
        a{font-family:inherit;}
        button,input,textarea{font-family:'DM Sans',sans-serif;}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#e5e7eb;border-radius:4px}
      `}</style>
    </div>
  );
}
