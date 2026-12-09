import type { Rule, SchematicContext, Tree } from '@angular-devkit/schematics';
import type { NgAddSchema } from './schema';

interface WorkspaceProject {
  projectType?: string;
  sourceRoot?: string;
  architect?: { build?: BuildTarget };
  targets?: { build?: BuildTarget };
}

interface BuildOptions {
  styles?: (string | { input: string })[];
}

interface BuildTarget {
  options?: BuildOptions;
  configurations?: Record<string, BuildOptions>;
}

interface Workspace {
  defaultProject?: string;
  projects: Record<string, WorkspaceProject>;
}

const WORKSPACE_PATH = 'angular.json';
const STYLE_PATH = 'node_modules/@thehoperitual/ui/tokens/';
const TOKENS = STYLE_PATH + 'tokens.css';

function resolveProject(workspace: Workspace, name?: string): WorkspaceProject {
  const applications = Object.keys(workspace.projects).filter(
    (key) => workspace.projects[key]?.projectType === 'application',
  );
  const projectName = name ?? workspace.defaultProject ?? (applications.length === 1 ? applications[0] : undefined);
  const project = projectName ? workspace.projects[projectName] : undefined;
  if (project?.projectType === 'application') return project;
  throw new Error('Specify an Angular application with --project <name>.');
}

const stylePaths = (options: BuildOptions): string[] =>
  (options.styles ?? []).map((style) => typeof style === 'string' ? style : style.input);

function findTheme(tree: Tree, paths: string[]): number {
  return paths.findIndex((path) =>
    /@thehoperitual\/ui\/tokens\/themes\/[^/]+\.css$/.test(path)
    || (path.endsWith('.css') && tree.exists(path)
      && tree.readText(path).trimStart().startsWith('/* The Hope Ritual UI theme — primary ')),
  );
}

function addStyles(tree: Tree, options: BuildOptions): boolean {
  const styles = [...(options.styles ?? [])];
  const paths = stylePaths(options);
  const tokenIndex = paths.findIndex((path) => path.endsWith('@thehoperitual/ui/tokens/tokens.css'));
  const themeIndex = findTheme(tree, paths);
  if (tokenIndex >= 0 && (themeIndex < 0 || tokenIndex < themeIndex)) return false;

  const tokens = tokenIndex < 0 ? TOKENS : styles.splice(tokenIndex, 1)[0] ?? TOKENS;
  styles.splice(Math.max(themeIndex, 0), 0, tokens);
  options.styles = styles;
  return true;
}

function configureStyles(tree: Tree, workspace: Workspace, project: WorkspaceProject): void {
  const build = project.architect?.build ?? project.targets?.build;
  if (!build) throw new Error('The selected Angular application has no build target.');

  const styleOptions = [
    build.options ??= {},
    ...Object.values(build.configurations ?? {}).filter((options) => options.styles !== undefined),
  ];
  if (!styleOptions.map((options) => addStyles(tree, options)).some(Boolean)) return;

  const existing = tree.readText(WORKSPACE_PATH);
  const indent = existing.match(/\r?\n([\t ]+)"/)?.[1] ?? '  ';
  const newline = existing.includes('\r\n') ? '\r\n' : '\n';
  tree.overwrite(WORKSPACE_PATH, JSON.stringify(workspace, null, indent).replace(/\n/g, newline) + newline);
}

function scaffoldThemeToggle(tree: Tree, project: WorkspaceProject, context: SchematicContext): void {
  const path = `${project.sourceRoot ?? 'src'}/app/theme.service.ts`;
  if (tree.exists(path)) return;

  tree.create(path, `import { DOCUMENT } from '@angular/common';
import { Injectable, afterNextRender, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly mode = signal<Theme>('light');
  private browserReady = false;
  readonly theme = this.mode.asReadonly();

  constructor() {
    afterNextRender(() => {
      this.browserReady = true;
      const root = this.document.documentElement;
      const initial = root.getAttribute('data-theme');
      if (initial === 'light' || initial === 'dark') this.mode.set(initial);
      try {
        const stored = this.document.defaultView?.localStorage.getItem('thehoperitual-theme');
        if (stored === 'light' || stored === 'dark') this.mode.set(stored);
      } catch {
        // Optional browser storage may be blocked.
      }

      this.apply(this.mode());
    });
  }

  toggle(): void {
    const next = this.mode() === 'light' ? 'dark' : 'light';
    this.mode.set(next);
    if (this.browserReady) this.apply(next);
  }

  private apply(theme: Theme): void {
    this.document.documentElement.setAttribute('data-theme', theme);
    try {
      this.document.defaultView?.localStorage.setItem('thehoperitual-theme', theme);
    } catch {
      // Keep the active theme when browser storage is unavailable.
    }
  }
}
`);
  context.logger.info(`Created ${path}. Inject ThemeService and bind a button to toggle().`);
}

export function ngAdd(options: NgAddSchema): Rule {
  return (tree, context) => {
    if (!tree.exists(WORKSPACE_PATH)) throw new Error('Run this command in an Angular workspace.');

    const workspace = JSON.parse(tree.readText(WORKSPACE_PATH)) as Workspace;
    const project = resolveProject(workspace, options.project);
    configureStyles(tree, workspace, project);
    const build = project.architect?.build ?? project.targets?.build;
    if (findTheme(tree, stylePaths(build?.options ?? {})) < 0) {
      context.logger.warn(
        `Add a theme after tokens.css in angular.json: ${STYLE_PATH}themes/meadow.css (or another preset), `
        + 'or a theme.css downloaded from the Theme Builder. '
        + 'Components have no colours without one.',
      );
    }
    if (options.addThemeToggle) scaffoldThemeToggle(tree, project, context);
    return tree;
  };
}
