const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');

function addDark(cls, darkCls) {
    const regex = new RegExp(`(["'\\\`\\s])${cls}(["'\\\`\\s])`, 'g');
    content = content.replace(regex, `$1${cls} ${darkCls}$2`);
    // Run it twice to catch adjacent matches e.g. "bg-white text-slate-800"
    content = content.replace(regex, `$1${cls} ${darkCls}$2`);
}

// Ensure we don't accidentally do this if it's already done (though it shouldn't be)
content = content.replace(/dark:bg-slate-900/g, ''); 
content = content.replace(/dark:text-white/g, '');
content = content.replace(/dark:text-gray-200/g, '');
content = content.replace(/dark:text-gray-300/g, '');
content = content.replace(/dark:text-gray-400/g, '');
content = content.replace(/dark:border-white\/10/g, '');
content = content.replace(/dark:border-white\/20/g, '');
content = content.replace(/dark:bg-white\/5/g, '');
content = content.replace(/dark:bg-white\/10/g, '');
content = content.replace(/dark:bg-white\/20/g, '');
content = content.replace(/dark:bg-purple-900\/40/g, '');
content = content.replace(/dark:bg-cyan-900\/40/g, '');
content = content.replace(/dark:bg-\\[#050816\\]/g, '');

content = content.replace(/  +/g, ' ');

// 1. Backgrounds
addDark('bg-white', 'dark:bg-slate-900');
addDark('bg-slate-50', 'dark:bg-white/5');
addDark('bg-slate-100', 'dark:bg-white/10');
addDark('bg-slate-200', 'dark:bg-white/20');
addDark('bg-purple-50', 'dark:bg-purple-900/40');
addDark('bg-cyan-50', 'dark:bg-cyan-900/40');

// 2. Text Colors
addDark('text-slate-800', 'dark:text-white');
addDark('text-slate-700', 'dark:text-gray-200');
addDark('text-slate-600', 'dark:text-gray-300');
addDark('text-slate-500', 'dark:text-gray-400');
addDark('text-\\[#1e293b\\]', 'dark:text-white');

// 3. Borders
addDark('border-slate-200', 'dark:border-white/10');
addDark('border-slate-300', 'dark:border-white/20');

// Additional fix for any weird double spaces created
content = content.replace(/  +/g, ' ');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully injected dark: classes.');
