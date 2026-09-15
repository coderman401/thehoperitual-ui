const fs = require('fs');
let code = fs.readFileSync('projects/docs/src/app/pages/bottomsheet/bottomsheet-doc.ts', 'utf8');

code = code.replace(/\\\`/g, '`');

fs.writeFileSync('projects/docs/src/app/pages/bottomsheet/bottomsheet-doc.ts', code);
