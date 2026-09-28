const fs = require('fs');

// 1. Remove Inter and Plus Jakarta from index.html
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/family=Inter[a-zA-Z0-9@:;+]+(&|&amp;)/g, '');
html = html.replace(/family=Plus\+Jakarta\+Sans[a-zA-Z0-9@:;+]+(&|&amp;)/g, '');
fs.writeFileSync('index.html', html);

// 2. Add Roboto / Arial to body in index.css
let css = fs.readFileSync('src/index.css', 'utf8');
if (!css.includes('body {')) {
  css += '\n\nbody { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; }\n';
}
fs.writeFileSync('src/index.css', css);

// 3. Remove text-transparent bg-clip-text bg-gradient-to-r (Rainbow colors / harsh gradients)
const walk = function(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if (file.endsWith('.tsx') || file.endsWith('.ts')) {
              results.push(file);
            }
        }
    });
    return results;
}

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let orig = content;
  
  // Remove gradients
  content = content.replace(/\bbg-gradient-to-[-a-zA-Z0-9]+\b/g, '');
  content = content.replace(/\bfrom-[-a-zA-Z0-9]+\b/g, '');
  content = content.replace(/\bvia-[-a-zA-Z0-9]+\b/g, '');
  content = content.replace(/\bto-[-a-zA-Z0-9]+\b/g, '');
  content = content.replace(/\btext-transparent\b/g, 'text-[#111111] dark:text-[#fafafa]');
  content = content.replace(/\bbg-clip-text\b/g, '');
  
  // Clean spaces
  content = content.replace(/className="([^"]+)"/g, (match, p1) => {
    return `className="${p1.replace(/\s+/g, ' ').trim()}"`;
  });
  
  if (content !== orig) {
    fs.writeFileSync(file, content);
  }
});
