import React from 'react'


export default function TriageForm({ form, onChange, onSubmit, loading, onReset, webhook }){
return (
<div className="rounded-2xl p-6 bg-white/80 dark:bg-gray-900/60 backdrop-blur-md border border-white/40 dark:border-black/30 shadow-2xl">
<h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Triage Console</h2>
<p className="text-sm text-slate-600 dark:text-slate-300 mt-1">Enter patient details — AI will suggest allocation in seconds.</p>


<form onSubmit={onSubmit} className="mt-5 space-y-4">
<div>
<label className="text-sm text-slate-700 dark:text-slate-200">Name</label>
<input className="mt-1 w-full rounded-lg p-3 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-black/40 outline-none" value={form.name} onChange={(e)=>onChange('name', e.target.value)} placeholder="Patient name" />
</div>


<div className="flex gap-3">
<div className="flex-1">
<label className="text-sm text-slate-700 dark:text-slate-200">Age</label>
<input type="number" className="mt-1 w-full rounded-lg p-3 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-black/40" value={form.age} onChange={(e)=>onChange('age', e.target.value)} placeholder="Age" />
</div>
<div className="flex-1">
<label className="text-sm text-slate-700 dark:text-slate-200">BP</label>
<input className="mt-1 w-full rounded-lg p-3 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-black/40" value={form.vitals.bp} onChange={(e)=>onChange('vitals.bp', e.target.value)} placeholder="e.g. 120" />
</div>
</div>


<div className="flex gap-3">
<div className="flex-1">
<label className="text-sm text-slate-700 dark:text-slate-200">SpO₂</label>
<input className="mt-1 w-full rounded-lg p-3 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-black/40" value={form.vitals.spo2} onChange={(e)=>onChange('vitals.spo2', e.target.value)} placeholder="e.g. 95" />
</div>
<div className="flex-1">
<label className="text-sm text-slate-700 dark:text-slate-200">HR</label>
<input className="mt-1 w-full rounded-lg p-3 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-black/40" value={form.vitals.hr} onChange={(e)=>onChange('vitals.hr', e.target.value)} placeholder="e.g. 88" />
</div>
</div>


<div>
<label className="text-sm text-slate-700 dark:text-slate-200">Symptoms</label>
<textarea className="mt-1 w-full rounded-lg p-3 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-black/40" rows={4} value={form.symptoms} onChange={(e)=>onChange('symptoms', e.target.value)} placeholder="e.g. chest pain, breathless"></textarea>
</div>


<div className="flex gap-3">
<button type="submit" disabled={loading} className="flex-1 rounded-xl py-3 font-semibold bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow hover:scale-[1.01] transform transition">{loading ? 'Allocating...' : 'Allocate'}</button>
<button type="button" onClick={onReset} className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-black/30">Reset</button>
</div>


<div className="text-xs text-slate-500 dark:text-slate-400">Webhook: <code className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">{webhook || '(simulator mode)'}</code></div>
</form>
</div>
)
}