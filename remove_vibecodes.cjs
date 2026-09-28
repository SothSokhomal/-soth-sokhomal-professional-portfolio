const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.jsx') || file.endsWith('.js')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // 1. Remove shadows
  content = content.replace(/\bshadow-(sm|md|lg|xl|2xl|inner|none)\b/g, '');
  content = content.replace(/\bshadow-[-a-zA-Z0-9/]+\b/g, ''); // shadow-blue-500/20 etc
  content = content.replace(/\bshadow\b/g, ''); 

  // 2. Remove soft corner radius (keep rounded-full for avatars, remove others or make them rounded-sm)
  content = content.replace(/\brounded-(md|lg|xl|2xl|3xl)\b/g, 'rounded-none');
  content = content.replace(/\brounded\b/g, 'rounded-none');

  // 3. Remove pure white background
  content = content.replace(/\bbg-white\b/g, 'bg-[#fafafa]'); // slight off-white

  // 4. Remove drop shadows (drop-shadow-md etc)
  content = content.replace(/\bdrop-shadow-[-a-zA-Z0-9]+\b/g, '');

  // 5. Remove glassmorphism
  content = content.replace(/\bbackdrop-blur-[-a-zA-Z0-9]+\b/g, '');
  content = content.replace(/\bbg-white\/[0-9]+\b/g, '');
  content = content.replace(/\bbg-black\/[0-9]+\b/g, '');

  // 6. Remove hover animations
  content = content.replace(/\bhover:-translate-y-[-a-zA-Z0-9]+\b/g, '');
  content = content.replace(/\bhover:scale-[-a-zA-Z0-9]+\b/g, '');
  content = content.replace(/\btransition-[-a-zA-Z0-9]+\b/g, '');
  content = content.replace(/\bduration-[-a-zA-Z0-9]+\b/g, '');
  content = content.replace(/\banimate-[-a-zA-Z0-9]+\b/g, '');

  // 7. Remove purple and black (dark mode colors) - change dark:bg-slate-900 to dark:bg-[#111111]
  content = content.replace(/\bdark:bg-slate-900\b/g, 'dark:bg-[#111]');
  content = content.replace(/\bdark:bg-\[\#0e1422\]\b/g, 'dark:bg-[#111]');
  content = content.replace(/\bdark:bg-\[\#0a0d14\]\b/g, 'dark:bg-[#111]');
  content = content.replace(/\bdark:bg-slate-800\b/g, 'dark:bg-[#222]');
  content = content.replace(/\bdark:bg-slate-950\b/g, 'dark:bg-[#0a0a0a]');
  
  // Clean up multiple spaces inside class attributes
  content = content.replace(/className="([^"]+)"/g, (match, p1) => {
    return `className="${p1.replace(/\s+/g, ' ').trim()}"`;
  });

  if (content !== original) {
    fs.writeFileSync(file, content);
  }
});
console.log('Done refactoring tailwind classes!');
