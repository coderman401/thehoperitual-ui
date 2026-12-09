import { ListKeyManager } from '@angular/cdk/a11y';
import { OverlayRef } from '@angular/cdk/overlay';
import {
  ChangeDetectionStrategy, Component, ComponentRef, ElementRef, Injector, OnDestroy,
  TemplateRef, ViewEncapsulation, booleanAttribute, computed, contentChildren, effect,
  forwardRef, inject, input, model, signal, viewChild,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import {
  KinFormControl, KIN_FORM_FIELD, KIN_FORM_FIELD_CONTROL, KinFormFieldControl, ɵKinOverlayService,
} from '@thehoperitual/ui/core';
import { IconComponent } from '@thehoperitual/ui/icon';
import { Subscription } from 'rxjs';
import { KinSelectOptionComponent } from './select-option.component';
import { KinSelectPanelComponent } from './select-panel.component';
import { KIN_SELECT, KinSelectContext, SelectMode, SelectSize } from './select.token';

let nextListboxId = 0;

@Component({
  selector: 'kin-select',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'hostClasses()',
    role: 'combobox',
    'aria-haspopup': 'listbox',
    '[attr.aria-expanded]': 'isOpen()',
    '[attr.aria-controls]': 'isOpen() ? listboxId : null',
    '[attr.aria-activedescendant]': 'isOpen() && !searchable() ? activeOptionId() : null',
    '[attr.aria-labelledby]': 'labelledBy()',
    '[attr.aria-label]': 'ariaLabel() || null',
    '[attr.aria-disabled]': 'isDisabled() || null',
    '[attr.tabindex]': 'isDisabled() ? null : 0',
    '(click)': 'togglePanel()',
    '(keydown)': 'onKeydown($event)',
    '(blur)': 'onBlur()',
  },
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
  providers: [
    { provide: KIN_SELECT, useExisting: forwardRef(() => KinSelectComponent) },
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => KinSelectComponent), multi: true },
    { provide: KIN_FORM_FIELD_CONTROL, useExisting: forwardRef(() => KinSelectComponent) },
  ],
})
export class KinSelectComponent<T = unknown>
  extends KinFormControl<T | undefined>
  implements KinSelectContext, KinFormFieldControl, OnDestroy
{
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly overlayService = inject(ɵKinOverlayService);
  private readonly formField = inject(KIN_FORM_FIELD, { optional: true });

  readonly mode = input<SelectMode>('single');
  readonly size = input<SelectSize>('md');
  readonly placeholder = input('Select an option');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly searchable = input(false, { transform: booleanAttribute });
  readonly panelFullWidth = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input('', { alias: 'aria-label' });
  readonly value = model<T>();

  protected readonly labelledBy = computed(() =>
    !this.ariaLabel() && this.formField?.hasLabel?.() ? this.formField.labelId() : null,
  );
  protected readonly listboxId = `kin-select-listbox-${++nextListboxId}`;
  protected readonly activeOptionId = computed(() => this.activeOption()?.id ?? null);
  private readonly optionsTemplate = viewChild.required<TemplateRef<unknown>>('optionsTemplate');
  private readonly options = contentChildren(KinSelectOptionComponent, { descendants: true });
  private readonly activeOption = signal<KinSelectOptionComponent | null>(null);
  private readonly searchQuery = signal('');
  /** True while the person navigates with the keyboard, so the active option shows a focus ring. */
  private readonly keyboardNav = signal(false);
  private readonly formDisabled = signal(false);
  private readonly keyboardOptions = computed(() => this.options().map((option) => ({
    option,
    getLabel: () => option.getLabel(),
  })));
  private readonly keyManager = new ListKeyManager(this.keyboardOptions, inject(Injector))
    .withHomeAndEnd()
    .withTypeAhead()
    .skipPredicate(({ option }) => option.isDisabled() || !this.isOptionVisible(option.getLabel()));

  readonly focused = signal(false);
  readonly isOpen = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  protected readonly hostClasses = computed(() => [
    'kin-select',
    this.focused() ? 'kin-select--focused' : '',
    this.isDisabled() ? 'kin-select--disabled' : '',
    this.isOpen() ? 'kin-select--open' : '',
    `kin-select--${this.size()}`,
    this.formField ? 'kin-select--in-form-field' : '',
  ].filter(Boolean).join(' '));

  protected readonly displayValue = computed(() => {
    const value = this.value();
    if (value == null) return '';

    const label = (item: unknown) => this.options().find((option) => option.value() === item)?.getLabel()
      || String(item);
    if (this.mode() === 'single') return label(value);

    const values: readonly unknown[] = Array.isArray(value) ? value : [value];
    if (values.length === 0) return '';
    return label(values[0]);
  });

  /** In multi mode, how many selected values the trigger summarises as "+N". */
  protected readonly extraCount = computed(() => {
    const value = this.value();
    return this.mode() === 'multi' && Array.isArray(value) ? Math.max(value.length - 1, 0) : 0;
  });

  private overlay?: OverlayRef;
  private panel?: ComponentRef<KinSelectPanelComponent>;
  private panelSubscriptions?: Subscription;
  private onChange: (value: T | undefined) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    super();
    this.keyManager.change.subscribe(() => {
      const option = this.keyManager.activeItem?.option ?? null;
      this.activeOption()?.setActive(false);
      option?.setActive(true);
      this.activeOption.set(option);
      option?.scrollIntoView();
    });
    effect(() => {
      const panel = this.panel;
      const activeId = this.activeOptionId();
      const keyboard = this.keyboardNav();
      if (panel) {
        panel.setInput('activeId', activeId);
        panel.setInput('keyboard', keyboard);
      }
    });
    effect(() => {
      if (this.isDisabled() && this.isOpen()) this.closePanel(false);
    });
  }

  override writeValue(value: T | undefined): void {
    this.value.set(value);
  }

  override registerOnChange(fn: (value: T | undefined) => void): void {
    this.onChange = fn;
  }

  override registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  override setDisabledState(disabled: boolean): void {
    this.formDisabled.set(disabled);
  }

  isOptionVisible(label: string): boolean {
    return label.toLocaleLowerCase().includes(this.searchQuery());
  }

  isSelected(value: unknown): boolean {
    const current = this.value();
    return this.mode() === 'multi' ? Array.isArray(current) && current.includes(value) : current === value;
  }

  selectOption(value: unknown, selected: boolean): void {
    if (this.isDisabled()) return;
    if (this.mode() === 'single') {
      // Projected options provide the values associated with the consumer's model type.
      this.value.set(value as T);
      this.closePanel(true);
    } else {
      const current = this.value();
      const values: readonly unknown[] = Array.isArray(current) ? current : [];
      this.value.set((selected ? [...values, value] : values.filter((item) => item !== value)) as T);
    }

    this.onChange(this.value());
    this.onTouched();
  }

  protected onKeydown(event: KeyboardEvent, fromSearch = false): void {
    if (this.isDisabled() || event.isComposing) return;

    if (!this.isOpen()) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        this.openPanel(event.key === 'ArrowUp', true);
      }
      return;
    }

    this.keyboardNav.set(true);

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        event.stopPropagation();
        this.closePanel(true);
        return;
      case 'Tab':
        this.closePanel(fromSearch);
        return;
      case ' ':
      case 'Enter':
        if (event.key === ' ' && fromSearch) return;
        event.preventDefault();
        this.activeOption()?.select();
        return;
    }

    if (!fromSearch || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      this.keyManager.onKeydown(event);
    }
  }

  protected onBlur(): void {
    this.focused.set(false);
    this.onTouched();
  }

  protected togglePanel(): void {
    if (this.isOpen()) this.closePanel(true);
    else this.openPanel(false, false);
  }

  private openPanel(preferLast: boolean, viaKeyboard: boolean): void {
    if (this.isDisabled() || this.overlay) return;

    const { overlayRef, componentRef } = this.overlayService.openConnected(KinSelectPanelComponent, {
      trigger: this.element,
      position: 'bottom',
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
      offset: 4,
      minWidth: this.element.getBoundingClientRect().width,
      width: this.panelFullWidth() ? this.element.getBoundingClientRect().width : undefined,
    });

    this.overlay = overlayRef;
    this.panel = componentRef;
    componentRef.setInput('templateRef', this.optionsTemplate());
    componentRef.setInput('searchable', this.searchable());
    componentRef.setInput('fullWidth', this.panelFullWidth());
    componentRef.setInput('listboxId', this.listboxId);
    componentRef.setInput('labelledBy', this.labelledBy());
    componentRef.setInput('label', this.ariaLabel() || this.placeholder());
    componentRef.setInput('multi', this.mode() === 'multi');

    this.panelSubscriptions = new Subscription();
    this.panelSubscriptions.add(overlayRef.backdropClick().subscribe(() => this.closePanel(true)));
    this.panelSubscriptions.add(componentRef.instance.pointerMoved.subscribe(() => this.keyboardNav.set(false)));
    this.panelSubscriptions.add(componentRef.instance.keyPressed.subscribe((event) => this.onKeydown(event, true)));
    this.panelSubscriptions.add(componentRef.instance.searchChange.subscribe((query) => {
      this.searchQuery.set(query.trim().toLocaleLowerCase());
      this.keyManager.setActiveItem(-1);
      this.keyManager.setFirstItemActive();
    }));

    this.keyboardNav.set(viaKeyboard);
    componentRef.setInput('keyboard', viaKeyboard);
    this.isOpen.set(true);
    this.focused.set(true);
    const selected = this.keyboardOptions().find(({ option }) => option.isSelected() && !option.isDisabled());
    if (selected) this.keyManager.setActiveItem(selected);
    else if (preferLast) this.keyManager.setLastItemActive();
    else this.keyManager.setFirstItemActive();
    componentRef.setInput('activeId', this.activeOptionId());
  }

  private closePanel(restoreFocus: boolean): void {
    this.panelSubscriptions?.unsubscribe();
    this.overlay?.dispose();
    this.overlay = undefined;
    this.panel = undefined;
    this.searchQuery.set('');
    this.keyManager.cancelTypeahead().setActiveItem(-1);
    this.activeOption.set(null);
    this.isOpen.set(false);
    this.focused.set(false);
    if (restoreFocus) this.element.focus();
  }

  ngOnDestroy(): void {
    this.closePanel(false);
    this.keyManager.destroy();
  }
}
