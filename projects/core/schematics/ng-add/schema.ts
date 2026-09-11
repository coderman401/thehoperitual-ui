export interface NgAddSchema {
  /** Name of the Angular project to configure. Defaults to the workspace default project. */
  project?: string;
  /** Skip running npm install after adding Kinetic UI. */
  skipInstall?: boolean;
  /** Scaffold a dark/light theme toggle service and host binding in AppComponent. */
  addThemeToggle?: boolean;
}
