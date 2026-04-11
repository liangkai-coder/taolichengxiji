const fs = require('fs');
const path = require('path');

const appWxssPath = path.join(__dirname, '../dist/dev/mp-weixin/app.wxss');

if (!fs.existsSync(appWxssPath)) {
  console.log('app.wxss not found, skipping...');
  process.exit(0);
}

let content = fs.readFileSync(appWxssPath, 'utf8');

// Remove UnoCSS-generated escaped selectors that WXSS cannot parse, such as `.\?`.
content = content.replace(/\.\\\?[^{]*\{[^}]*\}/g, '');

// Remove leftover escape characters that may break WXSS parsing.
content = content.replace(/\\/g, '');

// Preserve the generated hidden host selector if it was truncated during cleaning.
if (content.includes('[data-c-h="tru')) {
  content = content.replace(/\[data-c-h="tru.*$/s, '[data-c-h="true"]{display: none !important;}');
}

fs.writeFileSync(appWxssPath, content, 'utf8');
console.log('Cleaned app.wxss successfully!');
