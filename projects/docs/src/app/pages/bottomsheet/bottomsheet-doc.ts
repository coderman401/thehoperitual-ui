import { Component, ChangeDetectionStrategy, signal, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  KinBottomSheet,
  KinBottomSheetRef,
  KIN_BOTTOMSHEET_DATA,
  KinBottomSheetConfig,
  KinBottomSheetHeaderComponent,
  KinBottomSheetContentComponent,
  KinBottomSheetDragHandleComponent,
} from '@kinetic-ui/core/bottomsheet';
import { ButtonComponent } from '@kinetic-ui/core/button';
import { KinRippleDirective } from '@kinetic-ui/core/primitives';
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
  selector: 'demo-bottomsheet-basic',
  standalone: true,
  imports: [
    CommonModule,
    KinBottomSheetHeaderComponent,
    KinBottomSheetContentComponent,
    KinBottomSheetDragHandleComponent,
    KinRippleDirective,
  ],
  styleUrls: ['./bottomsheet-doc.scss'],
  template: `
    <kin-bottomsheet-header [showCloseIcon]="true">
      <kin-bottomsheet-drag-handle></kin-bottomsheet-drag-handle>
      {{ data.title }}
    </kin-bottomsheet-header>
    <kin-bottomsheet-content>
      <p style="margin-top: 0;">Select an action to perform on this file:</p>
      <ul class="demo-list">
        <li class="demo-list-item" kinRipple (click)="close('share')">
          <span class="material-symbols-rounded demo-list-icon">share</span>
          <span>Share</span>
        </li>
        <li class="demo-list-item" kinRipple (click)="close('link')">
          <span class="material-symbols-rounded demo-list-icon">link</span>
          <span>Get link</span>
        </li>
        <li class="demo-list-item" kinRipple (click)="close('edit')">
          <span class="material-symbols-rounded demo-list-icon">edit</span>
          <span>Edit name</span>
        </li>
        <li
          class="demo-list-item"
          kinRipple
          (click)="close('delete')"
          style="color: var(--kin-color-danger)"
        >
          <span
            class="material-symbols-rounded demo-list-icon"
            style="color: var(--kin-color-danger)"
            >delete</span
          >
          <span>Delete collection</span>
        </li>
      </ul>
    </kin-bottomsheet-content>
  `,
})
export class DemoBottomSheetBasic {
  constructor(
    public bottomSheetRef: KinBottomSheetRef,
    @Inject(KIN_BOTTOMSHEET_DATA) public data: any,
  ) {}

  close(result: string) {
    this.bottomSheetRef.close(result);
  }
}

@Component({
  selector: 'app-bottomsheet-doc',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ButtonComponent,
    DocPageComponent,
    CodeBlockComponent,
    ApiTableComponent,
    ImportBlockComponent,
    KinTabsComponent,
    KinTabListComponent,
    KinTabComponent,
    KinTabPanelComponent,
  ],
  templateUrl: './bottomsheet-doc.html',
  styleUrls: ['./bottomsheet-doc.scss'],
})
export class BottomSheetDocComponent {
  activeTab = signal('overview');
  lastResult = signal<string | null>(null);

  api: ApiProperty[] = [
    {
      name: 'data',
      type: 'any',
      default: 'undefined',
      description: 'Data to inject into the bottom sheet component.',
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
      name: 'hasBackdrop',
      type: 'boolean',
      default: 'true',
      description: 'Whether the bottom sheet has a backdrop.',
    },
    {
      name: 'backdropClass',
      type: 'string',
      default: "''",
      description: 'Custom class for the backdrop.',
    },
    {
      name: 'panelClass',
      type: 'string',
      default: "''",
      description: 'Custom class for the panel container.',
    },
    {
      name: 'disableClose',
      type: 'boolean',
      default: 'false',
      description: 'Prevent closing on backdrop click.',
    },
    {
      name: 'closeOnEsc',
      type: 'boolean',
      default: 'true',
      description: 'Close when pressing Escape.',
    },
    {
      name: 'enterAnimationDuration',
      type: 'number',
      default: '300',
      description: 'Duration in ms for the enter animation.',
    },
    {
      name: 'exitAnimationDuration',
      type: 'number',
      default: '250',
      description: 'Duration in ms for the exit animation.',
    },
    {
      name: 'customHeight',
      type: 'string',
      default: 'null',
      description: 'Custom height for the bottom sheet panel.',
    },
  ];

  basicCode = `
import { KinBottomSheet, KinBottomSheetRef, KIN_BOTTOMSHEET_DATA } from '@kinetic-ui/core/bottomsheet';

@Component({
  template: \`
    <kin-bottomsheet-header [showCloseIcon]="true">
      <kin-bottomsheet-drag-handle></kin-bottomsheet-drag-handle>
      {{ data.title }}
    </kin-bottomsheet-header>
    <kin-bottomsheet-content>
      <p>Bottom sheet content goes here.</p>
    </kin-bottomsheet-content>
  \`
})
export class MyBottomSheet {
  constructor(
    public ref: KinBottomSheetRef,
    @Inject(KIN_BOTTOMSHEET_DATA) public data: any
  ) {}
}

// In your calling component
constructor(private bottomSheet: KinBottomSheet) {}

open() {
  const ref = this.bottomSheet.open(MyBottomSheet, { data: { title: 'Actions' } });
  ref.afterClosed().subscribe(result => console.log(result));
}
`;

  constructor(private bottomSheet: KinBottomSheet) {}

  openBasic() {
    const ref = this.bottomSheet.open(DemoBottomSheetBasic, {
      data: { title: 'File Actions' },
      enterAnimationDuration: 400000,
    });

    ref.afterClosed().subscribe((result) => {
      this.lastResult.set(result === undefined ? 'Dismissed' : result?.toString());
    });
  }

  openSize(size: 'sm' | 'md' | 'lg' | 'fullscreen') {
    this.bottomSheet.open(DemoBottomSheetBasic, {
      size,
      data: { title: `${size} Size` },
    });
  }

  openCustomWidth() {
    this.bottomSheet.open(DemoBottomSheetBasic, {
      customWidth: '75%',
      data: { title: 'Custom Width (75%)' },
    });
  }

  openCustomHeight() {
    this.bottomSheet.open(DemoBottomSheetBasic, {
      customHeight: '50vh',
      data: { title: 'Half Screen' },
    });
  }

  openConfig(config: KinBottomSheetConfig) {
    this.bottomSheet.open(DemoBottomSheetBasic, {
      ...config,
      data: { title: 'Configured' },
    });
  }

  openDisableClose() {
    this.bottomSheet.open(DemoBottomSheetBasic, {
      data: { title: 'Mandatory Action' },
      disableClose: true,
      closeOnEsc: false,
    });
  }
}
