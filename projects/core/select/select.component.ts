import {
  Component,
  ChangeDetectionStrategy,
  computed,
  ElementRef,
  forwardRef,
  inject,
  input,
  model,
  signal,
  ViewEncapsulation,
  OnDestroy,
  viewChild,
  TemplateRef,
  contentChildren,
  AfterContentInit,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { KinFormControl, KIN_FORM_FIELD, KIN_FORM_FIELD_CONTROL, KinFormFieldControl } from '@kinetic-ui/core/core';
import { KinOverlayService } from '@kinetic-ui/core/primitives';
import { Subscription } from 'rxjs';
import { KIN_SELECT, KinSelectContext, SelectMode } from './select.token';
import { KinSelectPanelComponent } from './select-panel.component';
import { KinSelectOptionComponent } from './select-option.component';
import { IconComponent } from '@kinetic-ui/core/icon';

@Component({
  imports: [IconComponent],
  selector: 'kin-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 
    '[class]': 'hostClasses()',
    '[attr.role]': '"combobox"',
    '[attr.aria-expanded]': 'isOpen()',
    '[attr.aria-haspopup]': '"listbox"',
    '[attr.aria-labelledby]': 'labelledBy()',
    '[attr.aria-label]': 'ariaLabel() || null',
    '[attr.aria-disabled]': 'isDisabled()',
    '[attr.tabindex]': 'isDisabled() ? null : 0',
    '(click)': 'onClick($event)',
    '(keydown)': 'onKeydown($event)',
    '(blur)': 'onBlur()'
  },
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  providers: [
    {
      provide: KIN_SELECT,
      useExisting: forwardRef(() => KinSelectComponent),
    },
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => KinSelectComponent),
      multi: true,
    },
    {
      provide: KIN_FORM_FIELD_CONTROL,
      useExisting: forwardRef(() => KinSelectComponent),
    }
  ],
})
export class KinSelectComponent extends KinFormControl<any | any[]> implements KinSelectContext, KinFormFieldControl, OnDestroy, AfterContentInit {
  private elementRef = inject(ElementRef);
  private overlayService = inject(KinOverlayService);
  private formField = inject(KIN_FORM_FIELD, { optional: true });

  readonly mode = input<SelectMode>('single');
  readonly placeholder = input<string>('Select an option');
  readonly disabled = input<boolean>(false);
  readonly searchable = input<boolean>(false);
  /** Stretches the options panel to the width of the select trigger. */
  readonly panelFullWidth = input<boolean>(false);
  /** Accessible name when the select is not inside a labelled form field. */
  readonly ariaLabel = input<string>('', { alias: 'aria-label' });

  readonly labelledBy = computed(() =>
    !this.ariaLabel() && this.formField?.hasLabel?.() ? this.formField.labelId() : null,
  );
  
  readonly value = model<any | any[]>();

  readonly optionsTemplate = viewChild.required<TemplateRef<unknown>>('optionsTemplate');
  readonly options = contentChildren(KinSelectOptionComponent, { descendants: true });

  readonly focused = signal(false);
  readonly isOpen = signal(false);

  private _formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this._formDisabled());

  readonly hostClasses = computed(() => {
    return [
      'kin-select',
      this.focused() ? 'kin-select--focused' : '',
      this.isDisabled() ? 'kin-select--disabled' : '',
      this.isOpen() ? 'kin-select--open' : '',
      this.formField ? 'kin-select--in-form-field' : ''
    ].filter(Boolean).join(' ');
  });

  readonly displayValue = computed(() => {
    const val = this.value();
    if (val === undefined || val === null || (Array.isArray(val) && val.length === 0)) {
      return '';
    }

    if (this.mode() === 'single') {
      const option = this.options().find(o => o.value() === val);
      return option ? (option.label() || option.value()) : val;
    } else if (this.mode() === 'multi') {
      const arr = Array.isArray(val) ? val : [val];
      if (arr.length === 0) return '';
      
      const firstOption = this.options().find(o => o.value() === arr[0]);
      const firstLabel = firstOption ? (firstOption.label() || firstOption.value()) : arr[0];
      
      if (arr.length === 1) {
        return firstLabel;
      }
      return `${firstLabel} + (${arr.length - 1} others)`;
    }
    return '';
  });

  private overlayRef: any = null;
  private componentRef: any = null;
  private backdropClickSub?: Subscription;

  // ── KinFormControl ──────────────────────────────────────────────────────────
  protected _onChange: (value: any) => void = () => {};
  protected _onTouched: () => void = () => {};

  override writeValue(value: any): void {
    this.value.set(value);
  }

  override registerOnChange(fn: (value: any) => void): void {
    this._onChange = fn;
  }

  override registerOnTouched(fn: () => void): void {
    this._onTouched = fn;
  }

  override setDisabledState(isDisabled: boolean): void {
    this._formDisabled.set(isDisabled);
  }

  // ── KinSelectContext ────────────────────────────────────────────────────────
  isSelected(val: any): boolean {
    const current = this.value();
    if (this.mode() === 'multi') {
      return Array.isArray(current) && current.includes(val);
    }
    return current === val;
  }

  selectOption(val: any, selected: boolean): void {
    if (this.mode() === 'single') {
      this.value.set(val);
      this.closePanel();
    } else {
      const current = Array.isArray(this.value()) ? [...this.value()] : [];
      if (selected && !current.includes(val)) {
        current.push(val);
      } else if (!selected && current.includes(val)) {
        const idx = current.indexOf(val);
        current.splice(idx, 1);
      }
      this.value.set(current);
    }
    
    this._onChange(this.value());
    this._onTouched();
  }

  ngAfterContentInit() {
    // When options change, if we have a display value, it will recompute
  }

  // ── Interactions ──────────────────────────────────────────────────────────
  onClick(event: Event) {
    if (this.isDisabled()) return;
    this.togglePanel();
  }

  onKeydown(event: KeyboardEvent) {
    if (this.isDisabled()) return;

    if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
      if (!this.isOpen()) {
        event.preventDefault();
        this.openPanel();
      }
    } else if (event.key === 'Escape' && this.isOpen()) {
      this.closePanel();
      this.elementRef.nativeElement.focus();
    }
  }

  onBlur() {
    this.focused.set(false);
    this._onTouched();
  }

  private togglePanel() {
    this.isOpen() ? this.closePanel() : this.openPanel();
  }

  private openPanel() {
    if (this.isOpen() || this.isDisabled() || this.overlayRef) return;

    const { overlayRef, componentRef } = this.overlayService.openConnected(KinSelectPanelComponent, {
      trigger: this.elementRef.nativeElement,
      position: 'bottom',
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      offset: 4,
      width: this.elementRef.nativeElement.getBoundingClientRect().width
    });

    this.overlayRef = overlayRef;
    this.componentRef = componentRef;
    this.isOpen.set(true);
    this.focused.set(true);

    if (this.overlayRef.hasAttached()) {
      this.backdropClickSub = this.overlayRef.backdropClick().subscribe(() => {
        this.closePanel();
      });
    }

    this.componentRef.setInput('templateRef', this.optionsTemplate());
    this.componentRef.setInput('searchable', this.searchable());
    this.componentRef.setInput('fullWidth', this.panelFullWidth());
    this.componentRef.instance.startEnterAnimation();

    // Listen to search changes if needed (to filter options)
    // Actually, filtering could be done by projecting items, but we need a way to tell the parent.
    // We could expose a search event.
  }

  private closePanel() {
    if (!this.isOpen()) return;

    if (this.componentRef) {
      this.componentRef.instance.startExitAnimation();
    }

    setTimeout(() => {
      this.destroyOverlay();
      this.isOpen.set(false);
    }, 200);
  }

  private destroyOverlay() {
    if (this.backdropClickSub) {
      this.backdropClickSub.unsubscribe();
      this.backdropClickSub = undefined;
    }
    if (this.overlayRef) {
      this.overlayRef.detach();
      this.overlayRef.dispose();
      this.overlayRef = null;
      this.componentRef = null;
    }
  }

  ngOnDestroy() {
    this.destroyOverlay();
  }
}
