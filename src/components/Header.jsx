import React from 'react'
import { motion } from 'framer-motion'


export default function Header({ isDark, onToggle }){
return (
<header className="fixed top-4 left-1/2 transform -translate-x-1/2 w-[92%] max-w-6xl z-30">
<div className="backdrop-blur-md bg-white/30 dark:bg-black/30 border border-white/40 dark:border-black/30 rounded-2xl px-5 py-3 flex items-center justify-between shadow-lg">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-400 to-pink-400 flex items-center justify-center text-white font-bold shadow-md">AI</div>
<div>
<div className="font-semibold text-slate-800 dark:text-slate-100">HealSense AI</div>
<div className="text-xs text-slate-600 dark:text-slate-300">Resource Allocation Engine</div>
</div>
</div>


<div className="flex items-center gap-3">
<button className="text-sm px-3 py-1 rounded-md bg-white/60 dark:bg-black/40 border border-white/30 dark:border-black/20">Dashboard</button>
<div className="flex items-center gap-2">
<span className="text-xs text-slate-600 dark:text-slate-300">{isDark ? 'Dark' : 'Light'}</span>
<button onClick={onToggle} className="relative inline-flex items-center h-8 w-14 rounded-full p-1 bg-white/80 dark:bg-black/60 border border-white/30 dark:border-black/20 shadow-sm" aria-label="Toggle theme">
<motion.span layout transition={{ type: 'spring', stiffness: 700, damping: 30 }} className={`h-6 w-6 rounded-full bg-yellow-400 dark:bg-yellow-300 shadow-md`} style={{ x: isDark ? 26 : 2 }} />
</button>
</div>
</div>
</div>
</header>
)
}