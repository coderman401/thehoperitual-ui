import { NgClass } from '@angular/common';
import { DOCUMENT } from '@angular/common';
import {
  computed,
  inject,
  NgZone,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewChild,
  ViewEncapsulation,
  effect,
  model,
  input,
  afterNextRender,
  output,
} from '@angular/core';

@Component({
  selector: 'kin-dialog-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'kin-dialog-header' },
  template: `<ng-content></ng-content>`,
})
export class KinDialogHeaderComponent {}

@Component({
  selector: 'kin-dialog-content',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'kin-dialog-content' },
  template: `<ng-content></ng-content>`,
})
export class KinDialogContentComponent {}

@Component({
  selector: 'kin-dialog-actions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'kin-dialog-actions' },
  template: `<ng-content></ng-content>`,
})
export class KinDialogActionsComponent {}

export type KinDialogPosition = 'center' | 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
export type KinDialogSize = 'sm' | 'md' | 'lg' | 'fullscreen';

@Component({
  selector: 'kin-dialog',
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'kin-dialog-wrapper',
  },
  template: `
    <dialog
      #dialog
      class="kin-dialog"
      [ngClass]="getClasses()"
      [attr.aria-labelledby]="ariaLabelledBy()"
      [attr.aria-label]="ariaLabel()"
      [attr.data-mode]="mode()"
      [attr.popover]="mode() === 'popover' ? 'auto' : null"
      (close)="onNativeClose()"
      (toggle)="onToggle($event)"
      (cancel)="onNativeCancel($event)"
      (click)="onBackdropClick($event)"
    >
      <div
        #backdrop
        class="kin-dialog-backdrop"
        [ngClass]="backdropClass()"
      ></div>
      <div #container class="kin-dialog-container" [ngClass]="customClass()">
        <ng-content></ng-content>
      </div>
    </dialog>
  `,
  styleUrls: ['./dialog.component.scss'],
})
export class KinDialogComponent {
  // Model input for two-way binding: [(open)]="isOpen"
  readonly open = model<boolean>(false);

  // Options
  readonly mode = input<'modal' | 'dialog' | 'popover'>('modal');
  readonly size = input<KinDialogSize>('md');
  readonly disableClose = input<boolean>(false); // If true, prevents Esc and light dismiss
  readonly ariaLabelledBy = input<string>();
  readonly ariaLabel = input<string>();
  readonly position = input<KinDialogPosition>('center');
  readonly customClass = input<string>('');
  readonly backdropClass = input<string>('');

  // Events
  readonly closed = output<void>();


  @ViewChild('dialog') private dialogRef!: ElementRef<HTMLDialogElement>;
  @ViewChild('backdrop') private backdropRef!: ElementRef<HTMLDivElement>;
  @ViewChild('container') private containerRef!: ElementRef<HTMLDivElement>;

  onToggle(event: any) {
    if (this.mode() === 'popover' && event.newState === 'closed') {
      if (this.open()) {
        this.open.set(false);
        this.closed.emit();
      }
    }
  }

  onBackdropClick(event: MouseEvent) {
    if (this.disableClose()) return;

    // If the click is on the dialog wrapper or the backdrop itself
    if (event.target === this.dialogRef?.nativeElement || event.target === this.backdropRef?.nativeElement) {
      const dialogEl = this.dialogRef?.nativeElement;
      if (dialogEl) {
        if (this.mode() === 'modal') {
            dialogEl.close();
          } else if(this.mode() === 'popover') {
            dialogEl.hidePopover();
          }else {
            dialogEl.close();
          }
      }
    }
  }

  private document = inject(DOCUMENT);

  getClasses() {
    return {
      [`kin-dialog--${this.size()}`]: true,
      [`kin-dialog--pos-${this.position()}`]: true,
    };
  }

  constructor() {
    effect(() => {
      const isOpen = this.open();
      const dialogEl = this.dialogRef?.nativeElement;

      if (dialogEl) {
        if (isOpen && !dialogEl.open) {
          if (this.mode() === 'modal') {
            dialogEl.showModal();
          } else if(this.mode() === 'popover') {
            dialogEl.showPopover();
          }else {
            dialogEl.show();
          }
        } else if (!isOpen && dialogEl.open) {
          dialogEl.close();
        }
      }

      // Always update body scroll on state change.
      // We wrap this in a microtask to ensure the DOM [open] attribute has updated if called synchronously.
      queueMicrotask(() => {
        this.updateBodyScroll();
      });
    });

}

  private updateBodyScroll() {
    // Check if there are any open modal dialogs
    const openModals = this.document.querySelectorAll('dialog.kin-dialog[open]');
    // We want to lock scroll if AT LEAST ONE modal dialog is open (mode === 'modal').
    // Since we don't have a reliable way to check the input value from the DOM directly if we don't reflect it,
    // let's reflect the mode to a data attribute. Wait, we don't have [attr.data-mode]. Let's add it.
    let hasModal = false;
    for (let i = 0; i < openModals.length; i++) {
      const modal = openModals.item(i);
      if (modal && modal.getAttribute('data-mode') === 'modal') {
        hasModal = true;
        break;
      }
    }

    if (hasModal) {
      this.document.body.style.overflow = 'hidden';
    } else {
      this.document.body.style.overflow = '';
    }
  }

  onNativeClose() {
    if (this.open()) {
      this.open.set(false);
      this.closed.emit();
    }
  }

  onNativeCancel(event: Event) {
    if (this.disableClose()) {
      event.preventDefault(); // Prevent closing on Esc
    }
  }

}
