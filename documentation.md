# Angular 21+ Independent UI Library Architecture & Setup Guide

## 1. Project Overview & Goals
This document outlines the architectural decisions and setup instructions for a modern, component-independent Angular 21+ UI library. 
* **Inspiration:** Angular Material (independent secondary entry points, robust theming).
* **Vibe/Aesthetic:** Modern, expressive, "GenZ / Creator" style. Vibrant, OLED-friendly dark modes, and soft tinted containers (avoiding the flat, corporate "admin dashboard" look).
* **Tech Stack:** Angular 21+ (Standalone components, Signals for inputs/outputs), SCSS for build-time math, CSS Custom Properties for runtime theming.

## 2. Workspace & Monorepo Structure
The project uses a standard Angular CLI workspace containing the library (`core`) and a documentation app (`docs`).

```text
thehoperitual-ui-workspace/
├── projects/
│   ├── docs/                          <-- Angular App for documentation & sandbox
│   └── core/                     <-- The UI Library
│       ├── ng-package.json            <-- Configured to export SCSS assets
│       ├── src/
│       │   ├── lib/
│       │   │   ├── core/              <-- Shared TS (services, tokens, constants)
│       │   │   │   ├── public-api.ts
│       │   │   │   └── ng-package.json
│       │   │   ├── button/            <-- Independent UI Component
│       │   │   │   ├── button.component.ts
│       │   │   │   ├── public-api.ts
│       │   │   │   └── ng-package.json
│       │   ├── styles/                <-- Shared SCSS & Theming Factory
│       │   │   ├── _theming.scss      
│       │   │   └── _index.scss
│       │   └── public-api.ts          <-- Root (kept mostly empty to prevent bundle bloat)
```

## 3. Strict Architectural Rules for Antigravity (AI Assistant)

### A. Component Independence (Secondary Entry Points)
* **Rule:** NEVER export UI components from the root `public-api.ts`.
* **Implementation:** Every component (e.g., Button, Card, Input) MUST have its own folder containing an `ng-package.json` and a `public-api.ts`.
* **ng-package.json format:**
  ```json
  {
    "lib": { "entryFile": "public-api.ts" }
  }
  ```
* **Benefit:** Perfect tree-shaking. Consumers import via `import { MyButtonComponent } from 'core/button';`.

### B. Angular 21+ Standards
* **Rule:** All components MUST be `standalone: true`.
* **Rule:** Use Angular Signals for inputs (`input<T>()`) and outputs (`output<T>()`).
* **Rule:** Avoid RxJS where Signals provide a cleaner reactive approach.

### C. Theming System Architecture
* **Rule:** Components MUST NEVER use hardcoded colors or SCSS variables directly for colors. They MUST use CSS Custom Properties (e.g., `var(--kin-color-primary)`).
* **SCSS Factory:** The library includes a highly advanced SCSS factory (`_theming.scss`) using `sass:color` and `sass:math`. 
* **Dynamic Generation:** The user only provides seed colors (e.g., Primary and Secondary). The SCSS factory dynamically generates an 8-color suite for each palette (Light and Dark variations):
  1. Base (`--kin-color-[name]`)
  2. On-Base (`--kin-color-on-[name]`) - Auto-calculated contrast (black/white)
  3. Hover (`--kin-color-[name]-hover`)
  4. Active (`--kin-color-[name]-active`)
  5. Subtle (`--kin-color-[name]-subtle`) - Deep tinted backgrounds
  6. Contrast (`--kin-color-[name]-contrast`) - Text on subtle backgrounds
  7. Container (`--kin-color-[name]-container`) - Soft cards/sections
  8. On-Container (`--kin-color-on-[name]-container`) - Text on containers

* **Palette Categories:** The theme factory supports Primary, Secondary, Tertiary, Success, Error, Warning, and Info, alongside comprehensive Surface and Background tokens.

## 4. Current State & Next Steps
We have successfully conceptualized the setup, folder structure, secondary entry-point logic, and the complete mathematical SCSS theming engine.

**Instructions for Antigravity (Next Steps):**
1. Read this architecture carefully.
2. Be prepared to scaffold the initial `_theming.scss` file with the Dart Sass math factory provided in the previous chat.
3. Assist the user in creating the first few foundational components (e.g., Button, Badge, Card) adhering strictly to the secondary entry point rule and utilizing the generated CSS variables.
4. Assist in setting up the `docs` app to consume and display these components, ensuring the base SCSS theme is imported properly.
