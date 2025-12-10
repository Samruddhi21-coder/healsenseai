import React, { useState, useEffect } from "react";

import Header from "./components/Header";
import TriageForm from "./components/TriageForm";
import LivePreview from "./components/LivePreview";
import Footer from "./components/Footer";

import { simulateDecision } from "./utils/simulator";

const WEBHOOK = import.meta.env.VITE_WEBHOOK_URL || ""; 
// If using Vite, env vars must start with VITE_
// Example .env file:  VITE_WEBHOOK_URL=https://your-n8n-webhook

export default function App() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    symptoms: "",
    vitals: { bp: "", spo2: "", hr: "" },
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("ha_theme");
    return saved ? saved === "dark" : false;
  });

  // Apply theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("ha_theme", isDark ? "dark" : "light");
  }, [isDark]);

  // Update form state
  function onChange(path, value) {
    if (path.startsWith("vitals.")) {
      const key = path.split(".")[1];
      setForm((s) => ({
        ...s,
        vitals: { ...s.vitals, [key]: value },
      }));
    } else {
      setForm((s) => ({ ...s, [path]: value }));
    }
  }

  // Submit triage form
  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    const payload = {
      patientId: `p-${Date.now()}`,
      name: form.name,
      age: Number(form.age) || null,
      symptoms: form.symptoms,
      vitals: form.vitals,
      arrivalTime: new Date().toISOString(),
      hospitalId: "demo-hospital-1",
    };

    try {
      if (!WEBHOOK) {
        // Local simulator mode
        await new Promise((r) => setTimeout(r, 600));
        const sim = simulateDecision(payload);
        setResult({ source: "simulator", payload: sim });
      } else {
        // Send to n8n API
        const res = await fetch(WEBHOOK, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error(`Webhook error: ${res.status}`);

        const data = await res.json();
        setResult({ source: "webhook", payload: data });
      }
    } catch (err) {
      setError(err.message || "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  function onReset() {
    setForm({
      name: "",
      age: "",
      symptoms: "",
      vitals: { bp: "", spo2: "", hr: "" },
    });
    setResult(null);
    setError(null);
  }

  function onClear() {
    setResult(null);
    setError(null);
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br 
      from-blue-50 via-pink-50 to-yellow-50 
      dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 
      transition-colors duration-700"
    >
      {/* HEADER */}
      <Header isDark={isDark} onToggle={() => setIsDark((d) => !d)} />

      {/* MAIN */}
      <main className="pt-28 pb-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6 items-start">
          
          {/* FORM (left) */}
          <div className="col-span-12 md:col-span-5">
            <TriageForm
              form={form}
              onChange={onChange}
              onSubmit={onSubmit}
              loading={loading}
              onReset={onReset}
              webhook={WEBHOOK}
            />

            {error && (
              <div className="mt-3 text-red-600 bg-red-100 border border-red-300 p-3 rounded-xl">
                <b>Error:</b> {error}
              </div>
            )}
          </div>

          {/* PREVIEW (right) */}
          <div className="col-span-12 md:col-span-7">
            <LivePreview result={result} onClear={onClear} />
          </div>
        </div>

        {/* Floating Help Button */}
        <div className="fixed right-6 bottom-6">
          <button
            onClick={() =>
              alert(
                "This is a demo frontend.\nConnect n8n using VITE_WEBHOOK_URL in .env to enable real automation."
              )
            }
            className="p-3 rounded-full shadow-lg 
                       bg-gradient-to-br from-pink-500 to-orange-400 
                       text-white"
          >
            Help
          </button>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
