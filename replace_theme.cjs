const fs = require('fs');
const path = 'c:/Users/Divya Dikkar/Downloads/aspireya (9)/src/App.tsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Primary Navy Buttons & Accents
content = content.replace(/bg-purple-600/g, 'bg-[#1E293B]');
content = content.replace(/hover:bg-purple-500/g, 'hover:bg-[#334155]');

// 2. Backgrounds & Containers
content = content.replace(/bg-slate-950/g, 'bg-white');
content = content.replace(/bg-slate-900\/80/g, 'bg-white/95');
content = content.replace(/bg-slate-900\/40/g, 'bg-white');
content = content.replace(/bg-slate-900/g, 'bg-white');
content = content.replace(/bg-white\/5/g, 'bg-slate-50');
content = content.replace(/bg-white\/10/g, 'bg-slate-100');
content = content.replace(/bg-white\/20/g, 'bg-slate-200');
content = content.replace(/bg-purple-950\/45/g, 'bg-white/95');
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
content = content.replace(/from-purple-500 via-cyan-400 to-indigo-600/g, 'from-[#f97316] via-[#d946ef] to-[#a855f7]');
content = content.replace(/from-purple-600 via-indigo-600 to-cyan-500/g, 'from-[#f97316] via-[#d946ef] to-[#a855f7]');
content = content.replace(/from-purple-600 to-indigo-600/g, 'from-[#f97316] to-[#a855f7]');
content = content.replace(/hover:from-purple-500 hover:to-indigo-500/g, 'hover:from-[#ea580c] hover:to-[#9333ea]');
content = content.replace(/from-purple-500 to-pink-500/g, 'from-[#f97316] to-[#a855f7]');
content = content.replace(/bg-purple-600\/10/g, 'bg-[#f97316]/10');
content = content.replace(/bg-cyan-500\/10/g, 'bg-[#a855f7]/10');
content = content.replace(/bg-purple-500\/10/g, 'bg-[#f97316]/10');

// 4. Typography
content = content.replace(/text-white/g, 'text-[#1E293B]');
content = content.replace(/text-gray-400/g, 'text-slate-500');
content = content.replace(/text-gray-300/g, 'text-slate-600');
content = content.replace(/text-slate-300/g, 'text-slate-600');
content = content.replace(/text-cyan-400/g, 'text-[#f97316]'); 
content = content.replace(/text-purple-300/g, 'text-[#a855f7]'); 
content = content.replace(/text-purple-500/g, 'text-[#a855f7]'); 
content = content.replace(/text-purple-400/g, 'text-[#a855f7]'); 

// 5. Fix text on dark buttons that just got turned to text-[#1E293B]
// Instead of complex regex which might fail, we can do targeted string replaces for buttons.
content = content.replace(/bg-\[#1E293B\] hover:bg-\[#334155\] text-\[#1E293B\]/g, 'bg-[#1E293B] hover:bg-[#334155] text-white');
content = content.replace(/bg-\[#1E293B\] text-\[#1E293B\]/g, 'bg-[#1E293B] text-white');
content = content.replace(/bg-gradient-to-r(.*?)text-\[#1E293B\]/g, 'bg-gradient-to-r-white');
content = content.replace(/bg-gradient-to-tr(.*?)text-\[#1E293B\]/g, 'bg-gradient-to-tr-white');
// The active tab nav uses bg-[#1E293B]
content = content.replace(/activeTab === tab\.id \? 'bg-\[#1E293B\] text-\[#1E293B\]'/g, "activeTab === tab.id ? 'bg-[#1E293B] text-white'");
content = content.replace(/activeTab === 'home' \? 'text-\[#1E293B\] bg-slate-50 shadow-sm border border-slate-200'/g, "activeTab === 'home' ? 'text-white bg-[#1E293B] shadow-sm border border-[#1E293B]'");
content = content.replace(/'text-slate-500 hover:text-\[#1E293B\] hover:bg-slate-50'/g, "'text-slate-500 hover:text-white hover:bg-[#334155]'");

// Let's replace the button text for the specific active tab links:
content = content.replace(/activeTab === id\n\s+\? 'text-\[#1E293B\] bg-slate-50 shadow-sm border border-slate-200'\n\s+: 'text-slate-500 hover:text-\[#1E293B\] hover:bg-slate-50'/g, 
"activeTab === id\n                  ? 'text-white bg-[#1E293B] shadow-sm border border-[#1E293B]'\n                  : 'text-slate-600 hover:text-white hover:bg-[#334155]'");

// The hero CTA button
content = content.replace(/bg-\[#1E293B\] hover:bg-\[#334155\] text-\[#1E293B\] rounded-full/g, 'bg-[#1E293B] hover:bg-[#334155] text-white rounded-full');

// Other specific elements
content = content.replace(/text-\[#1E293B\] font-bold text-center mb-8/g, 'text-[#1E293B] font-bold text-center mb-8');

fs.writeFileSync(path, content, 'utf8');
console.log('Replacements completed');
