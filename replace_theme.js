const fs = require('fs');
const path = 'c:/Users/Divya Dikkar/Downloads/aspireya (9)/src/App.tsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Primary Navy Buttons & Accents
// Change bg-purple-600 to dark navy for buttons:
content = content.replace(/bg-purple-600/g, 'bg-[#1E3A8A]');
content = content.replace(/hover:bg-purple-500/g, 'hover:bg-[#2563EB]');

// 2. Backgrounds & Containers
content = content.replace(/bg-slate-950/g, 'bg-white');
content = content.replace(/bg-slate-900\/80/g, 'bg-white/80');
content = content.replace(/bg-slate-900/g, 'bg-white');
content = content.replace(/bg-white\/5/g, 'bg-slate-50');
content = content.replace(/bg-white\/10/g, 'bg-slate-100');
content = content.replace(/bg-white\/20/g, 'bg-slate-200');
content = content.replace(/bg-purple-950\/45/g, 'bg-white/90');
content = content.replace(/bg-black\/85/g, 'bg-slate-900/50'); 
content = content.replace(/border-white\/5/g, 'border-slate-200');
content = content.replace(/border-white\/10/g, 'border-slate-200');
content = content.replace(/border-white\/15/g, 'border-slate-200');
content = content.replace(/border-white\/20/g, 'border-slate-300');
content = content.replace(/border-purple-500\/15/g, 'border-slate-200');
content = content.replace(/border-purple-500\/30/g, 'border-slate-300');
content = content.replace(/shadow-purple-900\/30/g, 'shadow-slate-200');
content = content.replace(/shadow-purple-500\/20/g, 'shadow-slate-300');

// 3. Gradients
// Replace cyan/purple gradients with orange/purple
content = content.replace(/from-purple-500 via-cyan-400 to-indigo-600/g, 'from-[#f97316] via-[#d946ef] to-[#a855f7]');
content = content.replace(/from-purple-600 via-indigo-600 to-cyan-500/g, 'from-[#f97316] via-[#d946ef] to-[#a855f7]');
content = content.replace(/from-purple-600 to-indigo-600/g, 'from-[#f97316] to-[#a855f7]');
content = content.replace(/hover:from-purple-500 hover:to-indigo-500/g, 'hover:from-[#ea580c] hover:to-[#9333ea]');
content = content.replace(/from-purple-500 to-pink-500/g, 'from-[#f97316] to-[#a855f7]');

// 4. Typography
// First, protect text-white on navy buttons by NOT replacing text-white if it's accompanied by bg-[#1E3A8A] or similar.
// Actually, it's easier to just replace text-white with text-slate-900, then fix buttons.
// Wait, text-white is used everywhere. Let's just replace text-white with text-slate-900.
content = content.replace(/text-white/g, 'text-slate-900');
content = content.replace(/text-gray-400/g, 'text-slate-500');
content = content.replace(/text-gray-300/g, 'text-slate-600');
content = content.replace(/text-slate-300/g, 'text-slate-600');
content = content.replace(/text-cyan-400/g, 'text-[#f97316]'); // Orange
content = content.replace(/text-purple-300/g, 'text-[#a855f7]'); // Purple

// 5. Fix text on dark buttons that just got turned to text-slate-900
// Anything with bg-[#1E3A8A] text-slate-900 should be bg-[#1E3A8A] text-white
content = content.replace(/bg-\[#1E3A8A\](.*?)text-slate-900/g, 'bg-[#1E3A8A]-white');
content = content.replace(/bg-gradient-to-r(.*?)text-slate-900/g, 'bg-gradient-to-r-white');

// 6. Navigation and Sidebar active states
content = content.replace(/bg-slate-50 text-slate-500/g, 'bg-slate-100 text-slate-900'); // active tab in mobile might be weird
content = content.replace(/bg-white\/5 text-gray-400/g, 'bg-slate-100 text-slate-600');

fs.writeFileSync(path, content, 'utf8');
console.log('Replacements completed');
