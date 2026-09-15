const fs = require('fs');
let code = fs.readFileSync('projects/docs/src/app/app.routes.ts', 'utf8');

code = code.replace(
  "];",
  "  {\n    path: 'components/bottomsheet',\n    loadComponent: () => import('./pages/bottomsheet/bottomsheet-doc').then((m) => m.BottomSheetDocComponent),\n  },\n];"
);

fs.writeFileSync('projects/docs/src/app/app.routes.ts', code);
