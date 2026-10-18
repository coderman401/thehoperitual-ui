import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  model,
  ViewEncapsulation,
  contentChildren,
  AfterContentInit,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { KinFormControl } from '@kinetic-ui/core/core';
import { KIN_LIST, KinListContext, ListSelectionMode } from './list.token';
import { KinListItemComponent } from './list-item.component';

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
export class KinListComponent extends KinFormControl<any | any[]> implements KinListContext {
  readonly selectionMode = input<ListSelectionMode>('none');
  readonly dense = input<boolean>(false);
  readonly bordered = input<boolean>(false);
  readonly dividers = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  
  readonly value = model<any | any[]>();

  readonly hostClasses = computed(() => {
    return [
      'kin-list',
      this.dense() ? 'kin-list--dense' : '',
      this.bordered() ? 'kin-list--bordered' : '',
      this.dividers() ? 'kin-list--dividers' : '',
      this.disabled() ? 'kin-list--disabled' : '',
    ].filter(Boolean).join(' ');
  });

  readonly role = computed(() => {
    return this.selectionMode() !== 'none' ? 'listbox' : 'list';
  });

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

  // ── KinListContext ──────────────────────────────────────────────────────────
  isSelected(val: any): boolean {
    if (this.selectionMode() === 'none') return false;
    const current = this.value();
    if (this.selectionMode() === 'multi') {
      return Array.isArray(current) && current.includes(val);
    }
    return current === val;
  }

  selectItem(val: any, selected: boolean): void {
    if (this.disabled()) return;

    if (this.selectionMode() === 'single') {
      if (selected) {
        this.value.set(val);
      } else if (this.value() === val) {
        // Unselecting the current item (optional, depends on radio behavior. 
        // Standard radio buttons don't unselect on click, but let's leave it possible)
        // For a listbox, you can unselect if desired, but we'll stick to native radio behavior.
      }
    } else if (this.selectionMode() === 'multi') {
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
}
