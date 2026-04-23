// App.jsx — Vanguard Dispatch root
import { useState } from "react";
import LandingPage from "./components/LandingPage.jsx";
import Dashboard from "./components/Dashboard.jsx";

export default function App() {
  const [page, setPage] = useState("landing");

  return page === "landing"
    ? <LandingPage onOpenApp={() => setPage("dashboard")} />
    : <Dashboard onGoHome={() => setPage("landing")} />;
}
