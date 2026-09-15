const fs = require('fs');

// Fix ripple directive
let rippleCode = fs.readFileSync('projects/core/primitives/ripple/ripple.directive.ts', 'utf8');
rippleCode = rippleCode.replace(
  "event.touches[0].clientX, event.touches[0].clientY",
  "event.touches[0]?.clientX || 0, event.touches[0]?.clientY || 0"
);
fs.writeFileSync('projects/core/primitives/ripple/ripple.directive.ts', rippleCode);

// Fix focus trap directive
let focusCode = fs.readFileSync('projects/core/primitives/a11y/focus-trap.directive.ts', 'utf8');
focusCode = focusCode.replace(
  "last.focus();",
  "last?.focus();"
);
focusCode = focusCode.replace(
  "first.focus();",
  "first?.focus();"
);
focusCode = focusCode.replace(
  "tabbable[0].focus();",
  "tabbable[0]?.focus();"
);
fs.writeFileSync('projects/core/primitives/a11y/focus-trap.directive.ts', focusCode);
