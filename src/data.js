// data.js — Vanguard Dispatch mock data and logic

export const DRIVERS = [
  { id: "D01", name: "Marcus T.",    phone: "+27 82 411 2233", route: "JHB → PTA",  status: "active",      lastSeen: "2 min ago",  load: "Electronics #8821",  eta: "14:32", response: 98 },
  { id: "D02", name: "Sarah M.",     phone: "+27 83 522 3344", route: "JHB → KZN",  status: "delayed",     lastSeen: "18 min ago", load: "Pharma #8814",       eta: "17:20", response: 71 },
  { id: "D03", name: "James K.",     phone: "+27 71 633 4455", route: "PTA → CPT",  status: "no-response", lastSeen: "34 min ago", load: "FMCG #8823",         eta: "—",     response: 45 },
  { id: "D04", name: "Thabo M.",     phone: "+27 74 744 5566", route: "JHB → DUR",  status: "active",      lastSeen: "1 min ago",  load: "Bulk #8817",         eta: "15:55", response: 92 },
  { id: "D05", name: "Linda N.",     phone: "+27 76 855 6677", route: "CPT → PTA",  status: "active",      lastSeen: "4 min ago",  load: "Auto Parts #8811",   eta: "14:18", response: 88 },
  { id: "D06", name: "Peter D.",     phone: "+27 82 966 7788", route: "DUR → JHB",  status: "delayed",     lastSeen: "22 min ago", load: "Cold Chain #8829",   eta: "16:45", response: 60 },
  { id: "D07", name: "Nomsa V.",     phone: "+27 81 077 8899", route: "JHB → BFN",  status: "active",      lastSeen: "7 min ago",  load: "Textiles #8832",     eta: "15:10", response: 95 },
  { id: "D08", name: "Sipho L.",     phone: "+27 82 188 0011", route: "PTA → DUR",  status: "active",      lastSeen: "3 min ago",  load: "Steel #8840",        eta: "16:00", response: 90 },
  { id: "D09", name: "Amara G.",     phone: "+27 83 299 1122", route: "JHB → CPT",  status: "no-response", lastSeen: "41 min ago", load: "Clothing #8841",     eta: "—",     response: 38 },
  { id: "D10", name: "Brian O.",     phone: "+27 74 300 2233", route: "CPT → DUR",  status: "active",      lastSeen: "6 min ago",  load: "Frozen #8843",       eta: "17:50", response: 84 },
  { id: "D11", name: "Fatima H.",    phone: "+27 76 411 3344", route: "DUR → PTA",  status: "delayed",     lastSeen: "27 min ago", load: "Chemicals #8845",    eta: "18:30", response: 55 },
  { id: "D12", name: "Kwame B.",     phone: "+27 81 522 4455", route: "JHB → EL",   status: "active",      lastSeen: "9 min ago",  load: "Machinery #8847",    eta: "15:40", response: 87 },
  { id: "D13", name: "Zanele P.",    phone: "+27 82 633 5566", route: "PTA → BFN",  status: "active",      lastSeen: "5 min ago",  load: "Furniture #8848",    eta: "14:55", response: 93 },
  { id: "D14", name: "Moses R.",     phone: "+27 83 744 6677", route: "CPT → JHB",  status: "no-response", lastSeen: "52 min ago", load: "Tyres #8850",        eta: "—",     response: 29 },
];

export const INITIAL_MESSAGES = [
  { id: 1,  from: "dispatcher", to: "D01",  text: "@D01 confirm delivery status for Electronics #8821",         ts: "13:41", read: true  },
  { id: 2,  from: "D01",        to: "sys",  text: "Confirmed. 12km from destination. ETA 14:32. No issues.",     ts: "13:42", read: true  },
  { id: 3,  from: "dispatcher", to: "D02",  text: "@D02 update location — you're flagged as delayed",            ts: "13:44", read: true  },
  { id: 4,  from: "sys",        to: "sys",  text: "⚠ D02 has not responded in 18 minutes",                      ts: "13:46", read: true, isAlert: true },
  { id: 5,  from: "dispatcher", to: "All",  text: "@All report current status and ETA",                          ts: "13:50", read: true  },
  { id: 6,  from: "D04",        to: "sys",  text: "D04 — on route, ETA 15:55. All good.",                        ts: "13:51", read: true  },
  { id: 7,  from: "D05",        to: "sys",  text: "D05 — 48km out, ETA 14:18. Load secure.",                     ts: "13:51", read: true  },
  { id: 8,  from: "D07",        to: "sys",  text: "D07 — departed depot 11:20. ETA 15:10. No issues.",           ts: "13:52", read: true  },
  { id: 9,  from: "sys",        to: "sys",  text: "⚠ D03 has not responded to any messages in 34 minutes — flagged for follow-up", ts: "13:55", read: true, isAlert: true },
  { id: 10, from: "dispatcher", to: "D03",  text: "@D03 urgent — confirm your current location and status",      ts: "13:56", read: false },
  { id: 11, from: "sys",        to: "sys",  text: "⚠ D06 reported delay — congestion on N3 near Harrismith",    ts: "14:02", read: false, isAlert: true },
  { id: 12, from: "dispatcher", to: "D06",  text: "@D06 noted. Can you estimate revised ETA?",                   ts: "14:03", read: false },
  { id: 13, from: "sys",        to: "sys",  text: "⚠ D09 — no response for 41 minutes. Inactivity alert raised.", ts: "14:05", read: false, isAlert: true },
  { id: 14, from: "sys",        to: "sys",  text: "⚠ D14 — no response for 52 minutes. Escalation recommended.", ts: "14:08", read: false, isAlert: true },
  { id: 15, from: "D08",        to: "sys",  text: "D08 — all clear. ETA 16:00. Load intact.",                    ts: "14:09", read: false },
];

export const AUTO_RESPONSES = {
  D01: ["Confirmed. All good on my end.", "10-4, understood.", "On it. ETA holding at 14:32."],
  D02: ["Copy. Running 25min behind — congestion on N1.", "Understood. Will update when clear.", "Apologies — traffic incident. Back moving now."],
  D03: ["Still here. Lost signal briefly. Now back.", "Copy that. Position: N14 near Pretoria West.", "Confirmed. Load intact. Resuming route."],
  D04: ["Roger. All systems go.", "Confirmed. ETA 15:55 still accurate.", "Understood. Continuing route."],
  D05: ["Copy. No issues.", "Confirmed. Load secure, ETA unchanged.", "10-4. On schedule."],
  D06: ["Revised ETA: 17:15 due to N3 incident.", "Copy. Making up time where possible.", "Understood. Will advise when clear."],
  D07: ["Confirmed. All good.", "On track. ETA 15:10.", "Copy that."],
  D08: ["All clear. Proceeding as planned.", "Confirmed. ETA 16:00.", "Copy — load secure."],
  D09: ["Still here — radio issue resolved.", "Apologies for silence. Back on comms now.", "Copy. ETA will be confirmed shortly."],
  D10: ["On schedule. No issues.", "ETA 17:50. Load secured.", "Confirmed. All good."],
  D11: ["Delayed — roadworks on N2. Revised ETA 18:30.", "Copy. Will update once clear.", "Understood. Making alternate route."],
  D12: ["Copy. ETA 15:40 still accurate.", "Confirmed. On route.", "All good on my end."],
  D13: ["On track. ETA 14:55.", "Confirmed. No issues.", "Copy that — proceeding."],
  D14: ["Signal restored. Back on comms.", "Copy. Position: R61 near Beaufort West.", "Apologies — phone battery died. Charging now."],
  ALL: ["D01 — active, ETA 14:32.", "D04 — active, ETA 15:55.", "D07 — active, ETA 15:10.", "D05 — active, ETA 14:18."],
};

export function parseCommand(text) {
  const lower = text.trim().toLowerCase();
  if (lower.startsWith("@all")) return { target: "All", type: "broadcast" };
  if (lower.startsWith("@delayed")) return { target: "Delayed", type: "group" };
  const match = text.match(/@(D\d+)/i);
  if (match) return { target: match[1].toUpperCase(), type: "individual" };
  return { target: "All", type: "broadcast" };
}

export function getStatusColor(status) {
  if (status === "active") return "#16a34a";
  if (status === "delayed") return "#d97706";
  if (status === "no-response") return "#dc2626";
  return "#6b7280";
}

export function getStatusBg(status) {
  if (status === "active") return "#f0fdf4";
  if (status === "delayed") return "#fffbeb";
  if (status === "no-response") return "#fef2f2";
  return "#f9fafb";
}

export function getStatusLabel(status) {
  if (status === "active") return "Active";
  if (status === "delayed") return "Delayed";
  if (status === "no-response") return "No Response";
  return status;
}
