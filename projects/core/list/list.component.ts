import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  model,
  ViewEncapsulation,
  signal,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { KinFormControl } from '@thehoperitual/ui/core';
import { KIN_LIST, KinListContext, ListSelectionMode } from './list.token';

@Component({
  selector: 'kin-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 
    '[class]': 'hostClasses()',
    '[attr.role]': 'role()'
  },
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  providers: [
    {
      provide: KIN_LIST,
      useExisting: forwardRef(() => KinListComponent),
    },
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => KinListComponent),
      multi: true,
    },
  ],
})
export class KinListComponent<T = unknown> extends KinFormControl<T | undefined> implements KinListContext {
  readonly selectionMode = input<ListSelectionMode>('none');
  readonly dense = input<boolean>(false);
  readonly bordered = input<boolean>(false);
  readonly dividers = input<boolean>(false);
  readonly disabled = input(false);
  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  
  readonly value = model<T>();

  readonly hostClasses = computed(() => {
    return [
      'kin-list',
      this.dense() ? 'kin-list--dense' : '',
      this.bordered() ? 'kin-list--bordered' : '',
      this.dividers() ? 'kin-list--dividers' : '',
      this.isDisabled() ? 'kin-list--disabled' : '',
    ].filter(Boolean).join(' ');
  });

  readonly role = computed(() => {
    return this.selectionMode() !== 'none' ? 'listbox' : 'list';
  });

  // ── KinFormControl ──────────────────────────────────────────────────────────
  protected _onChange: (value: T | undefined) => void = () => {};
  protected _onTouched: () => void = () => {};

  override writeValue(value: T | undefined): void {
    this.value.set(value);
  }

  override registerOnChange(fn: (value: T | undefined) => void): void {
    this._onChange = fn;
  }

  override registerOnTouched(fn: () => void): void {
    this._onTouched = fn;
  }

  // ── KinListContext ──────────────────────────────────────────────────────────
  override setDisabledState(disabled: boolean): void {
    this.formDisabled.set(disabled);
  }

  isSelected(val: unknown): boolean {
    if (this.selectionMode() === 'none') return false;
    const current = this.value();
    if (this.selectionMode() === 'multi') {
      return Array.isArray(current) && current.includes(val);
    }
    return current === val;
  }

  selectItem(val: unknown, selected: boolean): void {
    if (this.isDisabled()) return;

    if (this.selectionMode() === 'single') {
      if (selected) {
        this.value.set(val as T);
      }
    } else if (this.selectionMode() === 'multi') {
      const value = this.value();
      const current: unknown[] = Array.isArray(value) ? [...value] : [];
      if (selected && !current.includes(val)) {
        current.push(val);
      } else if (!selected && current.includes(val)) {
        const idx = current.indexOf(val);
        current.splice(idx, 1);
      }
      this.value.set(current as T);
    }

    this._onChange(this.value());
    this._onTouched();
  }
}
