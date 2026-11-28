const fs = require('fs');
const path = require('path');
const lucide = require('./node_modules/lucide-react');

function findImports(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      findImports(full);
    } else if (f.endsWith('.js')) {
      const content = fs.readFileSync(full, 'utf8');
      const matches = content.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]lucide-react['"]/g);
      for (const match of matches) {
        const names = match[1].split(',').map(s => s.trim()).filter(Boolean);
        names.forEach(name => {
          if (!lucide[name]) {
            console.log('MISSING in file ' + full + ': ' + name);
          }
        });
      }
    }
  }
}

findImports('./src');
console.log('Checked all lucide imports!');
