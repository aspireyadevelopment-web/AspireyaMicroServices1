const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const replacements = [
    // Header & description
    ['border-b border-white/5 pb-4', 'border-b border-slate-200 dark:border-white/5 pb-4'],
    ['text-xs text-gray-400 mt-1', 'text-xs text-slate-500 dark:text-gray-400 mt-1'],

    // Form
    ['bg-slate-900/50 border border-white/10', 'bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10'],
    ['text-xs font-bold text-gray-300 tracking-wider', 'text-xs font-bold text-slate-700 dark:text-gray-300 tracking-wider'],
    ['w-full bg-slate-950 border border-white/5 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none', 'w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-white focus:outline-none'],
    ['w-full bg-slate-950 border border-white/5 rounded-lg p-3 text-xs text-white focus:outline-none h-24', 'w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-lg p-3 text-xs text-slate-800 dark:text-white focus:outline-none h-24'],
    ['bg-slate-950 border border-white/5 rounded-lg p-1.5 text-xs text-white', 'bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-lg p-1.5 text-xs text-slate-800 dark:text-white'],
    ['bg-white/5 border border-white/5 text-center text-xs text-gray-400', 'bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-center text-xs text-slate-500 dark:text-gray-400'],

    // Threads List
    ['cosmic-glass border border-white/5 hover:border-purple-500/20', 'cosmic-glass border border-slate-200 dark:border-white/5 hover:border-purple-500/30 dark:hover:border-purple-500/20'],
    ['text-[10px] text-gray-400 font-mono', 'text-[10px] text-slate-500 dark:text-gray-400 font-mono'],
    ['font-semibold text-sm text-white hover:text-purple-300', 'font-semibold text-sm text-slate-800 dark:text-white hover:text-purple-500 dark:hover:text-purple-300'],
    ['text-xs text-gray-400 line-clamp-2 leading-relaxed', 'text-xs text-slate-600 dark:text-gray-400 line-clamp-2 leading-relaxed'],
    ['pt-3 border-t border-white/5 text-xs text-gray-400', 'pt-3 border-t border-slate-200 dark:border-white/5 text-xs text-slate-500 dark:text-gray-400'],
    ['gap-1 hover:text-white transition-colors', 'gap-1 hover:text-slate-800 dark:hover:text-white transition-colors'],

    // Thread View
    ['text-xs text-purple-400 hover:underline', 'text-xs text-purple-600 dark:text-purple-400 hover:underline'],
    ['bg-slate-900/40 border border-white/10 space-y-4', 'bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 space-y-4'],
    ['text-[11px] text-gray-400', 'text-[11px] text-slate-500 dark:text-gray-400'],
    ['font-bold text-lg text-white', 'font-bold text-lg text-slate-800 dark:text-white'],
    ['text-xs text-gray-300 leading-relaxed whitespace-pre-wrap', 'text-xs text-slate-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap'],
    ['pt-3 border-t border-white/5', 'pt-3 border-t border-slate-200 dark:border-white/5'],
    ['bg-white/5 hover:bg-white/10 rounded-lg text-xs flex items-center gap-1 text-purple-300', 'bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-xs flex items-center gap-1 text-purple-600 dark:text-purple-300'],
    
    // Responses
    ['font-bold text-gray-400 tracking-wider', 'font-bold text-slate-500 dark:text-gray-400 tracking-wider'],
    ['bg-white/5 border border-white/5 space-y-2', 'bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 space-y-2'],
    ['text-[10px] text-gray-400', 'text-[10px] text-slate-500 dark:text-gray-400'],
    ['text-xs text-gray-300 leading-relaxed leading-5', 'text-xs text-slate-700 dark:text-gray-300 leading-relaxed leading-5'],
    ['w-full bg-slate-950 border border-white/5 rounded-lg p-3 text-xs text-white focus:outline-none h-20', 'w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-lg p-3 text-xs text-slate-800 dark:text-white focus:outline-none h-20'],
    ['text-center text-gray-500 pt-4', 'text-center text-slate-500 pt-4'],

    // Leaderboard
    ['cosmic-glass border border-white/10 space-y-4', 'cosmic-glass border border-slate-200 dark:border-white/10 space-y-4'],
    ['border-b border-white/5', 'border-b border-slate-200 dark:border-white/5'],
    ['text-gray-300 truncate max-w-[120px] font-medium', 'text-slate-700 dark:text-gray-300 truncate max-w-[120px] font-medium']
];

// Apply replacements ONLY within the community section (roughly lines 3280 to 3500)
// To do this safely, we will just do global replace but check if they affect other tabs.
// Most of these are very specific to community, but to be safe, we extract the community section:
const startIdx = code.indexOf(`{/* TAB 6: COMMUNITY DISCUSSION FORUMS */}`);
const endIdx = code.indexOf(`{/* TAB 7: STUDENT DASHBOARD */}`);

let communitySection = code.substring(startIdx, endIdx);

replacements.forEach(([from, to]) => {
    communitySection = communitySection.replaceAll(from, to);
});

code = code.substring(0, startIdx) + communitySection + code.substring(endIdx);
fs.writeFileSync('src/App.tsx', code);
console.log('Replacements applied successfully');
