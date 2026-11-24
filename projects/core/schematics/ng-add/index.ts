import { Rule, SchematicContext, Tree, chain, noop } from '@angular-devkit/schematics';
import { NodePackageInstallTask } from '@angular-devkit/schematics/tasks';
import { NgAddSchema } from './schema';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

interface WorkspaceProject {
  architect?: {
    build?: {
      options?: {
        styles?: (string | { input: string })[];
      };
    };
  };
  projectType?: string;
}

interface Workspace {
  defaultProject?: string;
  projects: Record<string, WorkspaceProject>;
}

function getWorkspace(tree: Tree): Workspace {
  const workspaceBuffer = tree.read('angular.json');
  if (!workspaceBuffer) {
    throw new Error(
      'Could not find angular.json. Make sure you are running this inside an Angular workspace.',
    );
  }
  return JSON.parse(workspaceBuffer.toString()) as Workspace;
}

function resolveProject(workspace: Workspace, projectName?: string): string {
  if (projectName) {
    if (!workspace.projects[projectName]) {
      throw new Error(`Project "${projectName}" does not exist in angular.json.`);
    }
    return projectName;
  }
  if (workspace.defaultProject) {
    return workspace.defaultProject;
  }
  const projectNames = Object.keys(workspace.projects);
  if (projectNames.length === 0) {
    throw new Error('No projects found in angular.json.');
  }
  return projectNames[0];
}

// ---------------------------------------------------------------------------
// Rules
// ---------------------------------------------------------------------------

/**
 * Adds the Kinetic UI theme CSS import to the project's global stylesheet.
 * If the project uses `styles.scss` or `styles.css`, prepends the import at
 * the top so it is always available to every component.
 */
function addThemeImport(projectName: string): Rule {
  return (tree: Tree, context: SchematicContext): Tree => {
    const workspace = getWorkspace(tree);
    const project = workspace.projects[projectName];

    const styles = project?.architect?.build?.options?.styles;
    if (!styles || styles.length === 0) {
      context.logger.warn(
        'Could not detect a global stylesheet. Add the following import manually:\n' +
          '  @import "@kinetic-ui/core/tokens/tokens.css";\n' +
          '  @import "@kinetic-ui/core/tokens/theme.css";',
      );
      return tree;
    }

    // Resolve the first stylesheet path (handles both string and object forms)
    const firstStyle = styles[0];
    const stylePath = typeof firstStyle === 'string' ? firstStyle : firstStyle.input;

    if (!tree.exists(stylePath)) {
      context.logger.warn(
        `Could not find "${stylePath}". Add the theme import manually:\n` +
          '  @import "@kinetic-ui/core/tokens/tokens.css";\n' +
          '  @import "@kinetic-ui/core/tokens/theme.css";',
      );
      return tree;
    }

    const existing = tree.read(stylePath)!.toString('utf-8');
    const themeImport = stylePath.endsWith('.scss')
      ? '@use "@kinetic-ui/core/tokens/tokens.css";\n@use "@kinetic-ui/core/tokens/theme.css";\n'
      : '@import "@kinetic-ui/core/tokens/tokens.css";\n@import "@kinetic-ui/core/tokens/theme.css";\n';

    if (existing.includes('@kinetic-ui/core/tokens/theme')) {
      context.logger.info('Kinetic UI theme import already present — skipping.');
      return tree;
    }

    tree.overwrite(stylePath, themeImport + '\n' + existing);
    context.logger.info(`✓ Added Kinetic UI theme import to ${stylePath}`);
    return tree;
  };
}

/**
 * Scaffolds a lightweight ThemeService + a `data-theme` attribute toggle that
 * persists the user's preference to localStorage.
 */
function scaffoldThemeToggle(projectName: string): Rule {
  return (tree: Tree, context: SchematicContext): Tree => {
    const workspace = getWorkspace(tree);
    const project = workspace.projects[projectName];

    // Determine src root
    const srcRoot = (project as unknown as { sourceRoot?: string }).sourceRoot ?? 'src';
    const appRoot = `${srcRoot}/app`;

    const themeServicePath = `${appRoot}/theme.service.ts`;
    if (tree.exists(themeServicePath)) {
      context.logger.info('theme.service.ts already exists — skipping scaffold.');
      return tree;
    }

    const themeServiceContent = `import { Injectable, signal, effect, inject, DOCUMENT } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  readonly theme = signal<Theme>(
    (localStorage.getItem('kinetic-theme') as Theme | null) ?? 'light',
  );

  constructor() {
    effect(() => {
      const t = this.theme();
      this.document.documentElement.setAttribute('data-theme', t);
      localStorage.setItem('kinetic-theme', t);
    });
  }

  toggle(): void {
    this.theme.update((t) => (t === 'light' ? 'dark' : 'light'));
  }
}
`;

    tree.create(themeServicePath, themeServiceContent);
    context.logger.info(`✓ Created ThemeService at ${themeServicePath}`);
    context.logger.info(
      'Inject ThemeService in your AppComponent and call theme.toggle() from a button to switch themes.',
    );

    return tree;
  };
}

/**
 * Schedules npm install (skipped when --skip-install is passed).
 */
function installPackage(skip: boolean): Rule {
  return (_tree: Tree, context: SchematicContext): void => {
    if (!skip) {
      context.addTask(new NodePackageInstallTask());
      context.logger.info('Scheduling npm install...');
    }
  };
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

export function ngAdd(options: NgAddSchema): Rule {
  return (tree: Tree, context: SchematicContext) => {
    const workspace = getWorkspace(tree);
    const projectName = resolveProject(workspace, options.project);

    context.logger.info(`Adding Kinetic UI to project "${projectName}"...`);

    return chain([
      addThemeImport(projectName),
      options.addThemeToggle ? scaffoldThemeToggle(projectName) : noop(),
      installPackage(options.skipInstall ?? false),
    ]);
  };
}
