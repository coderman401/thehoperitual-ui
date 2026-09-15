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
import { KinDialogConfig } from './dialog-config';
import { KinDialogRef } from './dialog-ref';

@Component({
  selector: 'kin-dialog-container',
  standalone: true,
  imports: [NgComponentOutlet, NgClass, KinFocusTrapDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrls: ['./dialog.component.scss'],
  template: `
    <div role="dialog" aria-modal="true" kinFocusTrap tabindex="-1"
      #dialog
      class="kin-dialog"
      [ngClass]="getDialogClasses()"
      (click)="onBackdropClick($event)"
      [style.--enter-duration]="
        config().enterAnimationDuration ? config().enterAnimationDuration + 'ms' : '200ms'
      "
      [style.--exit-duration]="
        config().exitAnimationDuration ? config().exitAnimationDuration + 'ms' : '200ms'
      "
    >
      @if (config().hasBackdrop !== false) {
        <div
          #backdrop
          class="kin-dialog-backdrop"
          [ngClass]="config().backdropClass || ''"
          [class.kin-dialog-backdrop--hidden]="isClosing()"
        ></div>
      }
      <div
        #container
        class="kin-dialog-container"
        [ngClass]="config().panelClass || ''"
        [class.kin-dialog-container--hidden]="isClosing()"
        [style.height]="config().customHeight || null"
        [style.width]="config().customWidth || null"
        [style.max-width]="config().customWidth ? '100%' : null"
      >
        <div #outletHost class="kin-dialog-outlet">
          <ng-container *ngComponentOutlet="componentType()"></ng-container>
        </div>
      </div>
    </div>
  `,
})
export class KinDialogContainerComponent implements AfterViewInit, OnDestroy {
  isClosing = signal(false);
  config = input.required<KinDialogConfig>();
  componentType = input.required<Type<any>>();

  @ViewChild('dialog') dialogRef!: ElementRef<HTMLDivElement>;
  @ViewChild('backdrop') backdropRef!: ElementRef<HTMLDivElement>;

  private outletHost = viewChild<ElementRef<HTMLElement>>('outletHost');

  constructor(private readonly kinDialogRef: KinDialogRef) {
    afterRenderEffect(() => {
      const hostClass = this.config()?.hostClass || 'kin-dialog-host';
      const child = this.outletHost()?.nativeElement.firstElementChild;
      if (child && hostClass) {
        child?.classList?.add(hostClass);
      }
    });
  }

  ngAfterViewInit() {
    if (this.config().hasBackdrop !== false) {
      document.body.style.overflow = 'hidden';
    }

    if (this.config().hasBackdrop === false) {
      
      this.dialogRef.nativeElement.setAttribute('data-mode', 'dialog');
    } else {
      
    }
  }

  ngOnDestroy() {
    const openDialogs = document.querySelectorAll('.kin-dialog-backdrop');
    if (openDialogs.length <= 1) {
      document.body.style.overflow = '';
    }
  }

  getDialogClasses() {
    return {
      [`kin-dialog--${this.config().size || 'md'}`]: true,
      [`kin-dialog--pos-${this.config().position || 'center'}`]: true,
    };
  }

  onBackdropClick(event: MouseEvent) {
    if (this.config().disableClose) return;

    if (
      event.target === this.dialogRef.nativeElement ||
      (this.backdropRef && event.target === this.backdropRef.nativeElement)
    ) {
      this.kinDialogRef.close();
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      const closeOnEsc = this.config().closeOnEsc !== false;
      const disableClose = this.config().disableClose === true;

      if (!disableClose && closeOnEsc) {
        event.preventDefault();
        this.kinDialogRef.close();
      } else {
        event.preventDefault();
      }
    }
  }

  startCloseAnimation() {
    this.isClosing.set(true);
  }
}
