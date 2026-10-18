### Core Layer
- This is the base layer of the design system. It is the foundation on which the entire design system is built.

                    DESIGN SYSTEM
                         │
             ┌───────────┴───────────┐
             │                       │
        FOUNDATION                 TOKENS
             │                       │
     ┌───────┼────────┐       ┌──────┼───────┐
     │       │        │       │      │       │
   Color  Type      Shape   Spacing Elevation Motion
                           │
                           ↓
                    SYSTEM TOKENS
                           │
                           ↓
                  COMPONENT TOKENS
                           │
                           ↓
                     COMPONENTS
                           │
             ┌─────────────┼─────────────┐
             │             │             │
          Button          Card          Chip

### Angular Architecture
- New architecture is almost similar like the current one just few changes.

projects/
└── core/
    └── |
        ├── foundation/
        │   ├── tokens/
        │   ├── theme/
        │   ├── typography/
        │   ├── elevation/
        │   └── motion/
        │
        ├── primitives/
        │   ├── surface/
        │   ├── focus-ring/
        │   ├── icon/
        │   └── ripple/
        │
        ├── button/
        ├── card/
        ├── chip/
        ├── input/
        ├── checkbox/
        ├── radio/
        ├── select/
        ├── dialog/
        ├── menu/
        ├── tooltip/
        └── ...
        │
        ├── directives/
        ├── services/
        └── public-api.ts


### Theming Architecture
- Theme is the most important part of the design system. It is the foundation on which the entire design system is built.

theme/
├── tokens/
│   ├── color.scss
│   ├── typography.scss
│   ├── shape.scss
│   ├── spacing.scss
│   ├── elevation.scss
│   └── motion.scss
│
├── themes/
│   ├── light.scss
│   ├── dark.scss
│   └── high-contrast.scss
│
└── theme.scss


# Rules
- Rules are the backbone of the design system. They are the foundation on which the entire design system is built.

M3 DESIGN SYSTEM RULES
├── Global principles
├── Color rules
├── Typography rules
├── Shape rules
├── Elevation rules
├── Spacing/density rules
├── State rules
├── Accessibility rules
└── Component specifications
    ├── Button
    ├── Card
    ├── Chip
    ├── Input
    └── ...