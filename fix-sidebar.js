const fs = require('fs');
let code = fs.readFileSync('projects/docs/src/app/layout/sidebar.ts', 'utf8');

code = code.replace(
  "{ label: 'Bottom Sheet', route: '/components/bottom-sheet', icon: 'drag_handle' },",
  "{ label: 'BottomSheet', route: '/components/bottomsheet', icon: 'bottom_panel_open' },"
);

fs.writeFileSync('projects/docs/src/app/layout/sidebar.ts', code);
