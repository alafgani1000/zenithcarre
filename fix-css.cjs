const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  let newContent = content;

  // Canonical classes
  newContent = newContent.replace(/aspect-\[16\/9\]/g, 'aspect-video');
  newContent = newContent.replace(/aspect-\[16\/10\]/g, 'aspect-16/10');
  newContent = newContent.replace(/aspect-\[4\/3\]/g, 'aspect-4/3');
  newContent = newContent.replace(/aspect-\[4\/5\]/g, 'aspect-4/5');
  newContent = newContent.replace(/bg-gradient-to-b/g, 'bg-linear-to-b');
  newContent = newContent.replace(/bg-gradient-to-t/g, 'bg-linear-to-t');
  newContent = newContent.replace(/w-\[28rem\]/g, 'w-md');
  newContent = newContent.replace(/h-\[28rem\]/g, 'h-112');

  // Specific conflicts
  // 'border' and 'border-0' on the specialty badges: 'border px-2.5 ... border-0'
  newContent = newContent.replace(/border (px-2\.5 py-0\.5 [^"']+) border-0/g, '$1');
  
  // text-sm and text-xs on buttons: 'text-sm font-medium ... text-xs' -> remove text-sm
  newContent = newContent.replace(/text-sm (font-medium[^"']+?) text-xs/g, '$1 text-xs');
  
  // text-sm and text-base on buttons in index.html
  newContent = newContent.replace(/text-sm (font-medium[^"']+?) text-base/g, '$1 text-base');

  // border-input and border-foreground/20
  newContent = newContent.replace(/border-input ([^"']+?) border-foreground\/20/g, '$1 border-foreground/20');

  // hidden and flex conflict in contact.html
  // Look for 'hidden ... flex' or similar. 
  newContent = newContent.replace(/hidden ([^"']*?) flex/g, '$1 flex'); // Actually just remove hidden if it's supposed to be flex

  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Fixed: ${filePath}`);
  }
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === 'dist' || file === '.git' || file === 'documentation') continue;
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else {
      if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx') || fullPath.endsWith('.html')) {
        replaceInFile(fullPath);
      }
    }
  }
}

walkDir(path.join(__dirname, 'src'));
walkDir(path.join(__dirname, 'html-template', 'src'));
console.log('Done fixing CSS.');
