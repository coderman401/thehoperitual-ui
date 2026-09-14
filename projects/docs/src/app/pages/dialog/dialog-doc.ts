import {
  Component,
  ChangeDetectionStrategy,
  signal,
  Inject,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  KinDialog,
  KinDialogRef,
  KIN_DIALOG_DATA,
  KinDialogConfig,
  KinDialogHeaderComponent,
  KinDialogContentComponent,
  KinDialogActionsComponent,
  KinDialogCloseDirective,
} from '@kinetic-ui/core/dialog';
import { ButtonComponent } from '@kinetic-ui/core/button';
import {
  KinTabsComponent,
  KinTabListComponent,
  KinTabComponent,
  KinTabPanelComponent,
} from '@kinetic-ui/core/tabs';
import { CodeBlockComponent } from '../../shared/code-block/code-block';
import { DocPageComponent } from '../../layout/doc-page';
import { ApiProperty, ApiTableComponent } from '../../shared/api-table/api-table';
import { ImportBlockComponent } from '../../shared/import-block/import-block.component';

@Component({
  selector: 'demo-dialog-basic',
  standalone: true,
  imports: [
    CommonModule,
    ButtonComponent,
    KinDialogHeaderComponent,
    KinDialogContentComponent,
    KinDialogActionsComponent,
    KinDialogCloseDirective,
  ],
  template: `
    <kin-dialog-header [showCloseIcon]="true">Welcome to Kinetic</kin-dialog-header>
    <kin-dialog-content>
      <p>
        Hello <strong>{{ data.name }}</strong
        >! This is a dialog opened via the KinDialog service.
      </p>
      <h2 mat-dialog-title>Install Angular</h2>
      <h3>Develop across all platforms</h3>
      <p>
        Learn one way to build applications with Angular and reuse your code and abilities to build
        apps for any deployment target. For web, mobile web, native mobile and native desktop.
      </p>

      <h3>Speed &amp; Performance</h3>
      <p>
        Achieve the maximum speed possible on the Web Platform today, and take it further, via Web
        Workers and server-side rendering. Angular puts you in control over scalability. Meet huge
        data requirements by building data models on RxJS, Immutable.js or another push-model.
      </p>

      <h3>Incredible tooling</h3>
      <p>
        Build features quickly with simple, declarative templates. Extend the template language with
        your own components and use a wide array of existing components. Get immediate
        Angular-specific help and feedback with nearly every IDE and editor. All this comes together
        so you can focus on building amazing apps rather than trying to make the code work.
      </p>

      <h3>Loved by millions</h3>
      <p>
        From prototype through global deployment, Angular delivers the productivity and scalable
        infrastructure that supports Google's largest applications.
      </p>

      <h3>What is Angular?</h3>

      <p>
        Angular is a platform that makes it easy to build applications with the web. Angular
        combines declarative templates, dependency injection, end to end tooling, and integrated
        best practices to solve development challenges. Angular empowers developers to build
        applications that live on the web, mobile, or the desktop
      </p>

      <h3>Architecture overview</h3>

      <p>
        Angular is a platform and framework for building client applications in HTML and TypeScript.
        Angular is itself written in TypeScript. It implements core and optional functionality as a
        set of TypeScript libraries that you import into your apps.
      </p>

      <p>
        The basic building blocks of an Angular application are NgModules, which provide a
        compilation context for components. NgModules collect related code into functional sets; an
        Angular app is defined by a set of NgModules. An app always has at least a root module that
        enables bootstrapping, and typically has many more feature modules.
      </p>

      <p>
        Components define views, which are sets of screen elements that Angular can choose among and
        modify according to your program logic and data. Every app has at least a root component.
      </p>

      <p>
        Components use services, which provide specific functionality not directly related to views.
        Service providers can be injected into components as dependencies, making your code modular,
        reusable, and efficient.
      </p>

      <p>
        Both components and services are simply classes, with decorators that mark their type and
        provide metadata that tells Angular how to use them.
      </p>

      <p>
        The metadata for a component class associates it with a template that defines a view. A
        template combines ordinary HTML with Angular directives and binding markup that allow
        Angular to modify the HTML before rendering it for display.
      </p>

      <p>
        The metadata for a service class provides the information Angular needs to make it available
        to components through Dependency Injection (DI).
      </p>

      <p>
        An app's components typically define many views, arranged hierarchically. Angular provides
        the Router service to help you define navigation paths among views. The router provides
        sophisticated in-browser navigational capabilities.
      </p>
    </kin-dialog-content>
    <kin-dialog-actions>
      <button kin-button variant="outlined" [kinDialogClose]="false">Cancel</button>
      <button kin-button variant="filled" (click)="confirm()">Confirm</button>
    </kin-dialog-actions>
  `,
})
export class DemoDialogBasic {
  constructor(
    public dialogRef: KinDialogRef<boolean>,
    @Inject(KIN_DIALOG_DATA) public data: any,
  ) {}

  confirm() {
    this.dialogRef.close(true);
  }
}

@Component({
  selector: 'doc-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    ButtonComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './dialog-doc.html',
  styleUrls: ['./dialog-doc.scss'],
})
export class DialogDocComponent {
  activeTab = signal('overview');
  lastResult = signal<string | null>(null);

  constructor(private dialog: KinDialog) {}

  openBasic() {
    const ref = this.dialog.open(DemoDialogBasic, {
      data: { name: 'User' },
    });

    ref.afterClosed().subscribe((result) => {
      this.lastResult.set(result === undefined ? 'Dismissed' : result.toString());
    });
  }

  openSize(size: 'sm' | 'md' | 'lg' | 'fullscreen') {
    this.dialog.open(DemoDialogBasic, {
      size,
      data: { name: `${size} Size` },
    });
  }

  openCustomHeight() {
    this.dialog.open(DemoDialogBasic, {
      customHeight: '400px',
      data: { name: 'Custom Height (400px)' },
    });
  }

  openCustomWidth() {
    this.dialog.open(DemoDialogBasic, {
      customWidth: '900px',
      data: { name: 'Custom Width (900px)' },
    });
  }

  openConfig(config: KinDialogConfig) {
    this.dialog.open(DemoDialogBasic, {
      ...config,
      data: { name: 'Configured' },
    });
  }

  api: ApiProperty[] = [
    {
      name: 'data',
      type: 'any',
      default: 'null',
      description: 'Data to inject into the modal component.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg' | 'fullscreen'",
      default: "'md'",
      description: 'Predefined size variants.',
    },
    {
      name: 'customWidth',
      type: 'string',
      default: 'null',
      description: 'Overrides the size variant to set a custom width.',
    },
    {
      name: 'disableClose',
      type: 'boolean',
      default: 'false',
      description: 'Prevents closing on backdrop click or ESC.',
    },
    {
      name: 'closeOnEsc',
      type: 'boolean',
      default: 'true',
      description: 'Whether the modal should close via ESC.',
    },
    {
      name: 'showCloseIcon',
      type: 'boolean',
      default: 'false',
      description: 'Option in kin-dialog-header to show an X icon.',
    },
    {
      name: 'backdropClass',
      type: 'string',
      default: "''",
      description: 'Custom CSS class for the backdrop.',
    },
    {
      name: 'panelClass',
      type: 'string',
      default: "''",
      description: 'Custom class for the overlay pane.',
    },
    {
      name: 'hostClass',
      type: 'string',
      default: "''",
      description: 'Custom class for the host component root.',
    },
    {
      name: 'enterAnimationDuration',
      type: 'number',
      default: '200',
      description: 'Duration in ms for the enter animation.',
    },
    {
      name: 'exitAnimationDuration',
      type: 'number',
      default: '200',
      description: 'Duration in ms for the exit animation.',
    },
    {
      name: 'hasBackdrop',
      type: 'boolean',
      default: 'true',
      description: 'Whether to show the backdrop.',
    },
    {
      name: 'position',
      type: "'center' | 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'",
      default: "'center'",
      description: 'Position of the dialog.',
    },
  ];

  basicCode = `
import { KinDialog, KinDialogRef, KIN_DIALOG_DATA, KinDialogHeaderComponent, KinDialogContentComponent, KinDialogActionsComponent, KinDialogCloseDirective } from '@kinetic-ui/core/dialog';

@Component({
  template: \`
    <kin-dialog-header [showCloseIcon]="true">Title</kin-dialog-header>
    <kin-dialog-content>Hello {{ data.name }}!</kin-dialog-content>
    <kin-dialog-actions>
      <button kin-button [kinDialogClose]="false">Cancel</button>
      <button kin-button (click)="dialogRef.close(true)">Confirm</button>
    </kin-dialog-actions>
  \`
})
export class MyDialog {
  constructor(
    public dialogRef: KinDialogRef<boolean>,
    @Inject(KIN_DIALOG_DATA) public data: any
  ) {}
}

// In your calling component
constructor(private dialog: KinDialog) {}

open() {
  const ref = this.dialog.open(MyDialog, { data: { name: 'Angular' } });
  ref.afterClosed().subscribe(result => console.log(result));
}`;

  configCode = `
this.dialog.open(MyDialog, {
  disableClose: true,
  hasBackdrop: false,
  enterAnimationDuration: 500,
  position: 'top-right'
});
`;
}
