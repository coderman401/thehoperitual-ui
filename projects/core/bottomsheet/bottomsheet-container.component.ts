import {
  signal,
  Component,
  ChangeDetectionStrategy,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  input,
  Type,
  HostListener,
  ViewEncapsulation,
  viewChild,
  inject,
  Renderer2,
  effect,
  afterRenderEffect,
} from '@angular/core';
import { NgClass, NgComponentOutlet } from '@angular/common';
import { KinFocusTrapDirective } from '@kinetic-ui/core/primitives';
import { KinBottomSheetConfig } from './bottomsheet-config';
import { KinBottomSheetRef } from './bottomsheet-ref';

@Component({
  selector: 'kin-bottomsheet-container',
  standalone: true,
  imports: [NgComponentOutlet, NgClass, KinFocusTrapDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['./bottomsheet.component.scss'],
  template: `
    <div class="kin-overlay-container">
      <div
        role="dialog"
        popover="manual"
        aria-modal="true"
        kinFocusTrap
        tabindex="-1"
        #dialog
        class="kin-bottomsheet"
        [ngClass]="getBottomSheetClasses()"
        (click)="onBackdropClick($event)"
        [style.--enter-duration]="
          config().enterAnimationDuration ? config().enterAnimationDuration + 'ms' : '300ms'
        "
        [style.--exit-duration]="
          config().exitAnimationDuration ? config().exitAnimationDuration + 'ms' : '250ms'
        "
      >
        @if (config().hasBackdrop !== false) {
          <div
            #backdrop
            class="kin-bottomsheet-backdrop"
            [ngClass]="config().backdropClass || ''"
            [class.kin-bottomsheet-backdrop--hidden]="isClosing()"
          ></div>
        }
        <div
          #container
          class="kin-bottomsheet-container"
          [ngClass]="config().panelClass || ''"
          [class.kin-bottomsheet-container--hidden]="isClosing()"
          [style.height]="config().customHeight || null"
          [style.width]="config().customWidth || null"
          [style.max-width]="config().customWidth ? '100%' : null"
        >
          <div #outletHost class="kin-bottomsheet-outlet">
            <ng-container *ngComponentOutlet="componentType()"></ng-container>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class KinBottomSheetContainerComponent implements AfterViewInit, OnDestroy {
  isClosing = signal(false);
  config = input.required<KinBottomSheetConfig>();
  componentType = input.required<Type<any>>();

  @ViewChild('dialog') dialogRef!: ElementRef<HTMLDivElement>;
  @ViewChild('backdrop') backdropRef!: ElementRef<HTMLDivElement>;

  private outletHost = viewChild<ElementRef<HTMLElement>>('outletHost');

  constructor(private readonly bottomSheetRef: KinBottomSheetRef) {
    afterRenderEffect(() => {
      const hostClass = this.config()?.hostClass || 'kin-bottomsheet-host';
      const child = this.outletHost()?.nativeElement.firstElementChild;
      if (child && hostClass) {
        child?.classList?.add(hostClass);
      }
    });
  }

  ngAfterViewInit() {
    if (this.config().hasBackdrop !== false) {
      document.body.style.overflow = 'hidden';
    } else {
      this.dialogRef.nativeElement.setAttribute('data-mode', 'dialog');
    }
    this.dialogRef.nativeElement.showPopover();
  }

  ngOnDestroy() {
    const openDialogs = document.querySelectorAll(
      '.kin-bottomsheet-backdrop, .kin-dialog-backdrop',
    );
    if (openDialogs.length <= 1) {
      document.body.style.overflow = '';
    }
  }

  getBottomSheetClasses() {
    return {
      [`kin-bottomsheet--${this.config().size || 'md'}`]: true,
    };
  }

  onBackdropClick(event: MouseEvent) {
    if (this.config().disableClose) return;

    if (
      event.target === this.dialogRef.nativeElement ||
      (this.backdropRef && event.target === this.backdropRef.nativeElement)
    ) {
      this.bottomSheetRef.close();
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      const closeOnEsc = this.config().closeOnEsc !== false;
      const disableClose = this.config().disableClose === true;

      if (!disableClose && closeOnEsc) {
        event.preventDefault();
        this.bottomSheetRef.close();
      } else {
        event.preventDefault();
      }
    }
  }

  startCloseAnimation() {
    this.isClosing.set(true);
  }
}
