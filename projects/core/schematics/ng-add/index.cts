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
const THEME = STYLE_PATH + 'theme.css';

function resolveProject(workspace: Workspace, name?: string): WorkspaceProject {
  const applications = Object.keys(workspace.projects).filter(
    (key) => workspace.projects[key]?.projectType === 'application',
  );
  const projectName = name ?? workspace.defaultProject ?? (applications.length === 1 ? applications[0] : undefined);
  const project = projectName ? workspace.projects[projectName] : undefined;
  if (project?.projectType === 'application') return project;
  throw new Error('Specify an Angular application with --project <name>.');
}

function addStyles(options: BuildOptions): boolean {
  const styles = [...(options.styles ?? [])];
  const paths = styles.map((style) => typeof style === 'string' ? style : style.input);
  const tokenIndex = paths.findIndex((path) => path.endsWith('@thehoperitual/ui/tokens/tokens.css'));
  const hasTheme = paths.some((path) => /@thehoperitual\/ui\/tokens\/(?:theme\.css|themes\/[^/]+\.css)$/.test(path));
  if (tokenIndex >= 0 && hasTheme) return false;

  if (tokenIndex < 0) styles.unshift(TOKENS);
  if (!hasTheme) styles.splice(Math.max(tokenIndex, 0) + 1, 0, THEME);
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
  if (!styleOptions.map(addStyles).some(Boolean)) return;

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
  private readonly preference = signal<Theme>('light');
  private browserReady = false;
  readonly theme = this.preference.asReadonly();

  constructor() {
    afterNextRender(() => {
      this.browserReady = true;
      try {
        this.preference.set(this.document.defaultView?.localStorage.getItem('thehoperitual-theme') === 'dark' ? 'dark' : 'light');
      } catch {
        // Optional browser storage may be blocked.
      }
      this.apply();
    });
  }

  toggle(): void {
    this.preference.update((theme) => theme === 'light' ? 'dark' : 'light');
    if (this.browserReady) this.apply();
  }

  private apply(): void {
    this.document.documentElement.setAttribute('data-theme', this.theme());
    try {
      this.document.defaultView?.localStorage.setItem('thehoperitual-theme', this.theme());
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
    if (options.addThemeToggle) scaffoldThemeToggle(tree, project, context);
    return tree;
  };
}
