import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { CheckboxComponent } from '@thehoperitual/ui/checkbox';
import {
  KIN_DRAWER_DATA,
  KinDrawer,
  KinDrawerActionsComponent,
  KinDrawerCloseDirective,
  KinDrawerConfig,
  KinDrawerContentComponent,
  KinDrawerHeaderComponent,
  KinDrawerSize,
} from '@thehoperitual/ui/drawer';
import { KinTabComponent, KinTabListComponent, KinTabPanelComponent, KinTabsComponent } from '@thehoperitual/ui/tabs';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { CssToken, DocCssTokenTableComponent } from '../../shared/css-token-table/css-token-table.component';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

@Component({
  selector: 'demo-filters-drawer',
  imports: [
    ButtonComponent,
    CheckboxComponent,
    KinDrawerHeaderComponent,
    KinDrawerContentComponent,
    KinDrawerActionsComponent,
    KinDrawerCloseDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <kin-drawer-header [showCloseIcon]="true">
      <h2 id="filters-title">Filter lessons</h2>
    </kin-drawer-header>
    <kin-drawer-content>
      <div class="doc-example-col" role="group" aria-labelledby="filters-subject">
        <h3 class="doc-example-heading" id="filters-subject">Subject</h3>
        @for (subject of subjects; track subject) {
          <kin-checkbox [label]="subject" [checked]="picked().includes(subject)" (checkedChange)="toggle(subject)" />
        }
      </div>
    </kin-drawer-content>
    <kin-drawer-actions>
      <button kinButton variant="text" (click)="picked.set([])">Clear</button>
      <button kinButton [kinDrawerClose]="picked()">Show lessons</button>
    </kin-drawer-actions>
  `,
})
export class DemoFiltersDrawer {
  protected readonly subjects = ['Maths', 'Reading', 'Science', 'Geography', 'Music'];
  protected readonly picked = signal(inject(KIN_DRAWER_DATA) as string[]);

  protected toggle(subject: string): void {
    this.picked.update((all) => (all.includes(subject) ? all.filter((one) => one !== subject) : [...all, subject]));
  }
}

@Component({
  selector: 'demo-lesson-drawer',
  imports: [ButtonComponent, KinDrawerHeaderComponent, KinDrawerContentComponent, KinDrawerActionsComponent, KinDrawerCloseDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <kin-drawer-header [showCloseIcon]="true">
      <h2 id="lesson-title">Adding fractions</h2>
    </kin-drawer-header>
    <kin-drawer-content tabindex="0">
      @for (note of notes; track note.title) {
        <h3>{{ note.title }}</h3>
        <p>{{ note.text }}</p>
      }
    </kin-drawer-content>
    <kin-drawer-actions>
      <button kinButton kinDrawerClose>Done</button>
    </kin-drawer-actions>
  `,
})
export class DemoLessonDrawer {
  protected readonly notes = [
    { title: 'What a fraction counts', text: 'The bottom number says how many equal parts the whole was cut into. The top number says how many of those parts you have. In 3/8 of a pizza there are eight slices, and three are yours.' },
    { title: 'Same bottom number', text: 'When the parts are the same size, count them. 2/8 and 3/8 make 5/8. The bottom number stays as it is, because the slices did not change size.' },
    { title: 'Different bottom numbers', text: 'A half and a quarter are cut differently, so they cannot be counted together yet. Cut the half in two. Now it is 2/4, and 2/4 and 1/4 make 3/4.' },
    { title: 'Finding parts of the same size', text: 'For 1/3 and 1/4, look for a number that both 3 and 4 divide into. Twelve works. 1/3 is 4/12 and 1/4 is 3/12, so together they make 7/12.' },
    { title: 'More than one whole', text: 'When the top number is larger than the bottom one, you have more than one whole. 5/4 is one whole and 1/4 left over, and it is written 1 1/4.' },
    { title: 'Checking the answer', text: 'Draw two bars of the same length and shade each fraction. If the shaded parts together look shorter or longer than your answer, go back and check that both were cut into parts of the same size.' },
    { title: 'Try these', text: 'Work out 1/5 and 2/5, then 1/2 and 1/6, then 3/4 and 1/2. The last one is more than one whole.' },
  ];
}

@Component({
  selector: 'doc-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    DocCssTokenTableComponent,
    ButtonComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './drawer-doc.html',
})
export class DrawerDocComponent {
  private readonly drawer = inject(KinDrawer);

  readonly activeTab = signal('overview');
  readonly subjects = signal<string[]>([]);
  readonly summary = computed(() =>
    this.subjects().length ? `Showing lessons in ${this.subjects().join(', ')}.` : 'Showing all lessons.',
  );
  readonly sizes: KinDrawerSize[] = ['sm', 'md', 'lg', 'fullscreen'];

  openFilters(config: KinDrawerConfig = {}): void {
    this.drawer
      .open<DemoFiltersDrawer, unknown, string[]>(DemoFiltersDrawer, {
        ariaLabelledBy: 'filters-title',
        data: this.subjects(),
        ...config,
      })
      .afterClosed()
      .subscribe((picked) => {
        if (picked) this.subjects.set(picked);
      });
  }

  openLesson(): void {
    this.drawer.open(DemoLessonDrawer, { ariaLabelledBy: 'lesson-title' });
  }

  configOptions: ApiProperty[] = [
    { name: 'side', type: "'start' | 'end'", default: "'end'", description: 'Edge it slides in from. start is the left edge in left-to-right pages.' },
    { name: 'size', type: "'sm' | 'md' | 'lg' | 'fullscreen'", default: "'md'", description: 'Width of the drawer. Every size fills the width below 30rem.' },
    { name: 'data', type: 'D', default: 'undefined', description: 'Passed to the component through KIN_DRAWER_DATA.' },
    { name: 'ariaLabel', type: 'string', default: 'undefined', description: 'Accessible name when no heading names the drawer.' },
    { name: 'ariaLabelledBy', type: 'string', default: 'undefined', description: 'ID of the heading that names the drawer.' },
    { name: 'hasBackdrop', type: 'boolean', default: 'true', description: 'Dim the page behind the drawer.' },
    { name: 'disableClose', type: 'boolean', default: 'false', description: 'Ignore Escape and backdrop clicks, so only your own buttons close it.' },
    { name: 'closeOnEsc', type: 'boolean', default: 'true', description: 'Close when Escape is pressed.' },
    { name: 'panelClass', type: 'string', default: 'undefined', description: 'Class added to the panel.' },
  ];

  serviceMethods: ApiProperty[] = [
    { name: 'open(component, config?)', type: 'KinDrawerRef<R>', description: 'Open a component in a drawer.' },
  ];

  refMethods: ApiProperty[] = [
    { name: 'close(result?)', type: 'void', description: 'Close the drawer, with an optional result.' },
    { name: 'afterClosed()', type: 'Observable<R | undefined>', description: 'Emits the result once, then completes.' },
  ];

  parts: ApiProperty[] = [
    { name: 'kin-drawer-header', type: 'component', description: 'Title row. Set [showCloseIcon]="true" (default false) for a Close button.' },
    { name: 'kin-drawer-content', type: 'component', description: 'The part that scrolls when it is taller than the drawer.' },
    { name: 'kin-drawer-actions', type: 'component', description: 'Buttons that stay at the bottom.' },
    { name: '[kinDrawerClose]', type: 'directive', description: 'Closes the drawer on click. Its value becomes the result.' },
    { name: 'KIN_DRAWER_DATA', type: 'InjectionToken<unknown>', description: 'The data passed to open().' },
  ];

  cssTokens: CssToken[] = [
    { name: '--kin-drawer-background', description: 'Background of the panel.' },
    { name: '--kin-drawer-color', description: 'Text colour of the panel.' },
    { name: '--kin-drawer-border-radius', description: 'Radius of the two corners away from the screen edge.' },
    { name: '--kin-drawer-padding', description: 'Space at the sides of the header, content and actions.' },
    { name: '--kin-drawer-width-sm', description: 'Width of the sm size.' },
    { name: '--kin-drawer-width-md', description: 'Width of the md size.' },
    { name: '--kin-drawer-width-lg', description: 'Width of the lg size.' },
    { name: '--kin-drawer-enter-duration', description: 'How long it takes to slide in.' },
    { name: '--kin-drawer-exit-duration', description: 'How long it takes to slide out.' },
  ];

  basicCode = `@Component({
  selector: 'demo-filters-drawer',
  imports: [
    ButtonComponent,
    CheckboxComponent,
    KinDrawerHeaderComponent,
    KinDrawerContentComponent,
    KinDrawerActionsComponent,
    KinDrawerCloseDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <kin-drawer-header [showCloseIcon]="true">
      <h2 id="filters-title">Filter lessons</h2>
    </kin-drawer-header>
    <kin-drawer-content>
      <div role="group" aria-labelledby="filters-subject">
        <h3 id="filters-subject">Subject</h3>
        @for (subject of subjects; track subject) {
          <kin-checkbox [label]="subject" [checked]="picked().includes(subject)" (checkedChange)="toggle(subject)" />
        }
      </div>
    </kin-drawer-content>
    <kin-drawer-actions>
      <button kinButton variant="text" (click)="picked.set([])">Clear</button>
      <button kinButton [kinDrawerClose]="picked()">Show lessons</button>
    </kin-drawer-actions>
  \`,
})
export class DemoFiltersDrawer {
  protected readonly subjects = ['Maths', 'Reading', 'Science', 'Geography', 'Music'];
  protected readonly picked = signal(inject(KIN_DRAWER_DATA) as string[]);

  protected toggle(subject: string): void {
    this.picked.update((all) => (all.includes(subject) ? all.filter((one) => one !== subject) : [...all, subject]));
  }
}

// In the page that opens it
private readonly drawer = inject(KinDrawer);
readonly subjects = signal<string[]>([]);

openFilters() {
  this.drawer
    .open<DemoFiltersDrawer, unknown, string[]>(DemoFiltersDrawer, {
      ariaLabelledBy: 'filters-title',
      data: this.subjects(),
    })
    .afterClosed()
    .subscribe((picked) => {
      if (picked) this.subjects.set(picked);
    });
}`;

  sideCode = `this.drawer.open(DemoFiltersDrawer, { side: 'start', ariaLabelledBy: 'filters-title' });
this.drawer.open(DemoFiltersDrawer, { side: 'end', ariaLabelledBy: 'filters-title' });`;

  sizeCode = `this.drawer.open(DemoFiltersDrawer, { size: 'sm', ariaLabelledBy: 'filters-title' });
this.drawer.open(DemoFiltersDrawer, { size: 'md', ariaLabelledBy: 'filters-title' });
this.drawer.open(DemoFiltersDrawer, { size: 'lg', ariaLabelledBy: 'filters-title' });
this.drawer.open(DemoFiltersDrawer, { size: 'fullscreen', ariaLabelledBy: 'filters-title' });`;

  longCode = `<kin-drawer-header [showCloseIcon]="true">
  <h2 id="lesson-title">Adding fractions</h2>
</kin-drawer-header>
<kin-drawer-content tabindex="0">
  @for (note of notes; track note.title) {
    <h3>{{ note.title }}</h3>
    <p>{{ note.text }}</p>
  }
</kin-drawer-content>
<kin-drawer-actions>
  <button kinButton kinDrawerClose>Done</button>
</kin-drawer-actions>`;

  closingCode = `this.drawer.open(DemoFiltersDrawer, { disableClose: true, ariaLabelledBy: 'filters-title' });
this.drawer.open(DemoFiltersDrawer, { closeOnEsc: false, ariaLabelledBy: 'filters-title' });
this.drawer.open(DemoFiltersDrawer, { hasBackdrop: false, ariaLabelledBy: 'filters-title' });`;

  stylingCode = `/* Pass panelClass: 'wide-filters' to open() */
.wide-filters {
  --kin-drawer-width-md: 36rem;
  --kin-drawer-background: var(--kin-color-surface-muted);
}`;
}
