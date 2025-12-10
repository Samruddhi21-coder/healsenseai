import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LivePreview({ result, onClear }) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    // clear copy/download feedback after a short delay
    if (copied || downloaded) {
      const t = setTimeout(() => {
        setCopied(false);
        setDownloaded(false);
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [copied, downloaded]);

  // safe helpers
  const payload = result?.payload ?? null;
  const score = payload?.priorityScore ?? 0;
  const category = (payload?.category ?? "—").toString();
  const resources = payload?.resources ?? { icu: 2, general: 5, ventilator: 1 };
  const decision = payload?.decision ?? "—";
  const reason = payload?.reason ?? "Awaiting input";
  const bedId = payload?.bedId ?? null;

  // progress percent (max at 10)
  const progressPercent = Math.min(100, Math.round((Number(score) / 10) * 100));

  // color class helpers
  const priorityColorClass =
    score >= 8 ? "bg-red-500 text-red-700 dark:text-red-300" :
    score >= 5 ? "bg-yellow-400 text-yellow-800 dark:text-yellow-300" :
    "bg-green-400 text-green-800 dark:text-green-300";

  const progressBgClass =
    score >= 8 ? "bg-red-500" :
    score >= 5 ? "bg-yellow-400" : "bg-green-400";

  // readable time (uses arrivalTime or created_at)
  const timeString = payload?.arrivalTime ?? payload?.created_at ?? null;
  const timeLabel = timeString ? (() => {
    const d = new Date(timeString);
    if (Number.isNaN(d.getTime())) return timeString;
    return d.toLocaleString();
  })() : "—";

  function handleCopy() {
    if (!payload) return;
    try {
      const text = JSON.stringify(payload, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      } else {
        // fallback
        const el = document.createElement("textarea");
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
    } catch (err) {
      console.error("copy failed", err);
    }
  }

  function handleDownload() {
    if (!payload) return;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `result_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
  }

  return (
    <div
      className="rounded-2xl p-6 bg-white/80 dark:bg-gray-900/60 backdrop-blur-md
                 border border-white/40 dark:border-black/30 shadow-2xl"
      aria-live="polite"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Live Allocation Preview
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            See AI decisions, priority, and resource snapshot.
          </p>
        </div>

        <div className="text-sm text-slate-600 dark:text-slate-300">
          Status:{" "}
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
            Connected
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Priority Card */}
        <motion.div
          layout
          whileHover={{ scale: 1.02 }}
          className={`p-4 rounded-xl border border-white/30 dark:border-black/20
                      bg-gradient-to-br from-white via-indigo-50 to-pink-50
                      dark:from-slate-800 dark:via-slate-800 dark:to-slate-900`}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-600 dark:text-slate-300">Priority</div>
              <div className="mt-2 text-3xl font-bold text-slate-800 dark:text-slate-100">
                {(payload?.category ?? "--").toString().toUpperCase()}
              </div>
            </div>

            <div className="text-right">
              <div className="text-sm text-slate-500 dark:text-slate-400">Score</div>
              <div className={`mt-1 text-2xl font-semibold ${priorityColorClass}`}>
                {payload ? score : "-"}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                className={`h-2 rounded-full ${progressBgClass}`}
              />
            </div>
          </div>

          <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Evaluated at: <span className="font-medium">{timeLabel}</span>
          </div>
        </motion.div>

        {/* Resource Snapshot */}
        <motion.div
          layout
          whileHover={{ scale: 1.02 }}
          className="p-4 rounded-xl border border-white/30 dark:border-black/20
                     bg-white/50 dark:bg-black/40"
        >
          <div className="text-xs text-slate-600 dark:text-slate-300">Resources</div>

          <div className="mt-3 grid grid-cols-3 gap-3">
            {/* ICU */}
            <div
              className="p-3 rounded-lg bg-white/80 dark:bg-gray-800/60 
                         text-center border border-white/20 dark:border-black/20"
              aria-label="ICU count"
            >
              <div className="text-sm text-slate-500 dark:text-slate-300">ICU</div>
              <div className="mt-1 text-xl font-bold text-indigo-600 dark:text-indigo-300">
                {resources.icu ?? 2}
              </div>
            </div>

            {/* General Beds */}
            <div
              className="p-3 rounded-lg bg-white/80 dark:bg-gray-800/60 
                         text-center border border-white/20 dark:border-black/20"
              aria-label="General beds count"
            >
              <div className="text-sm text-slate-500 dark:text-slate-300">General</div>
              <div className="mt-1 text-xl font-bold text-pink-600 dark:text-pink-300">
                {resources.general ?? 5}
              </div>
            </div>

            {/* Ventilators */}
            <div
              className="p-3 rounded-lg bg-white/80 dark:bg-gray-800/60 
                         text-center border border-white/20 dark:border-black/20"
              aria-label="Ventilator count"
            >
              <div className="text-sm text-slate-500 dark:text-slate-300">Vent</div>
              <div className="mt-1 text-xl font-bold text-emerald-600 dark:text-emerald-300">
                {resources.ventilator ?? resources.vent ?? 1}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Final Decision Card */}
        <motion.div
          layout
          className="col-span-1 md:col-span-2 p-4 rounded-xl border border-white/30 
                     dark:border-black/20 bg-gradient-to-br from-white to-indigo-50 
                     dark:from-slate-800 dark:to-slate-900"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-600 dark:text-slate-300">Final Decision</div>

              <div className="mt-2 text-xl font-bold text-slate-800 dark:text-slate-100">
                {decision}
              </div>

              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {reason}
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-500 dark:text-slate-400">Bed</div>
              <div className="mt-2 text-lg font-semibold text-indigo-600 dark:text-indigo-300">
                {bedId ?? "—"}
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-3 items-center">
            <button
              onClick={handleCopy}
              title="Copy JSON to clipboard"
              className="px-4 py-2 rounded-lg bg-white/80 dark:bg-black/40 border"
              aria-label="Copy JSON"
            >
              {copied ? "Copied" : "Copy JSON"}
            </button>

            <button
              onClick={handleDownload}
              title="Download result as JSON file"
              className="px-4 py-2 rounded-lg bg-white/80 dark:bg-black/40 border"
              aria-label="Download JSON"
            >
              {downloaded ? "Downloaded" : "Download JSON"}
            </button>

            <button
              onClick={onClear}
              className="px-4 py-2 rounded-lg border"
              aria-label="Clear result"
              title="Clear preview"
            >
              Clear
            </button>

            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  className="ml-auto text-sm text-slate-500 dark:text-slate-400"
                >
                  Source: <span className="font-semibold">{result.source ?? "n8n"}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Raw Output JSON */}
      <div className="mt-5">
        <div className="rounded-lg border border-white/30 dark:border-black/20 
                        p-3 bg-white/60 dark:bg-black/30">
          <div className="text-xs text-slate-500 dark:text-slate-300 mb-2">
            Raw Output
          </div>

          <pre
            className="text-sm max-h-48 overflow-auto bg-transparent 
                       text-slate-700 dark:text-slate-200 whitespace-pre-wrap break-all"
            aria-label="Raw JSON output"
          >
            {payload ? JSON.stringify(payload, null, 2) : "No result yet — submit a patient."}
          </pre>
        </div>
      </div>
    </div>
  );
}
