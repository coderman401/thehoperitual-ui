const fs = require('fs');
let code = fs.readFileSync('projects/core/primitives/ripple/ripple.directive.ts', 'utf8');
code = code.replace(/\\\`/g, '`');
code = code.replace(/\\\$\{/g, '${');
fs.writeFileSync('projects/core/primitives/ripple/ripple.directive.ts', code);
