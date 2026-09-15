const fs = require('fs');

const path1 = 'projects/core/bottomsheet/bottomsheet-container.component.ts';
let code1 = fs.readFileSync(path1, 'utf8');
code1 = code1.replace(/\\\`/g, '`');
code1 = code1.replace(/\\\$\{/g, '${');
fs.writeFileSync(path1, code1);

const path2 = 'projects/docs/src/app/pages/bottomsheet/bottomsheet-doc.ts';
let code2 = fs.readFileSync(path2, 'utf8');
code2 = code2.replace(/\\\`/g, '`');
code2 = code2.replace(/\\\$\{/g, '${');
fs.writeFileSync(path2, code2);

