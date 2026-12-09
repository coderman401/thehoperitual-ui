import {
  ChangeDetectionStrategy, Component, ElementRef, ViewEncapsulation, booleanAttribute, computed,
  forwardRef, input, model, numberAttribute, output, signal, viewChild, viewChildren,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { KinFormControl } from '@thehoperitual/ui/core';

export type SliderColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
export type SliderSize = 'sm' | 'md' | 'lg';
/** The value of a range slider: the lower and upper thumb. */
export type SliderRange = [number, number];
export type SliderValue = number | SliderRange;

interface SliderThumb {
  readonly index: number;
  readonly value: number;
  readonly fraction: number;
  readonly min: number;
  readonly max: number;
  readonly text: string;
  readonly label: string | null;
  readonly labelledBy: string | null;
  readonly id: string;
}

/** More tick marks than this stop reading as marks, so they are left out. */
const MAX_TICKS = 50;

let nextSliderId = 0;

function decimalsOf(value: number): number {
  const [, fraction = ''] = String(value).split('.');
  return fraction.length;
}

@Component({
  selector: 'kin-slider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => KinSliderComponent), multi: true }],
  host: {
    '[class]': 'hostClasses()',
    '[style.--kin-slider-start]': 'startFraction()',
    '[style.--kin-slider-end]': 'endFraction()',
  },
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss',
})
export class KinSliderComponent<T extends SliderValue = number> extends KinFormControl<T | undefined> {
  private readonly control = viewChild.required<ElementRef<HTMLElement>>('control');
  private readonly natives = viewChildren<ElementRef<HTMLInputElement>>('native');
  private readonly baseId = `kin-slider-${nextSliderId++}`;

  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  readonly step = input(1, { transform: numberAttribute });
  /** Two thumbs that pick a lower and an upper value. The value is then `[low, high]`. */
  readonly range = input(false, { transform: booleanAttribute });
  /** Shows the value above a thumb while it is hovered, focused or dragged. */
  readonly discrete = input(false, { transform: booleanAttribute });
  /** Keeps the value label above each thumb all the time and leaves room for it. */
  readonly showLabel = input(false, { transform: booleanAttribute });
  readonly showTicks = input(false, { transform: booleanAttribute });
  readonly color = input<SliderColor>('primary');
  readonly size = input<SliderSize>('md');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly name = input('');
  /** Turns a value into the text shown above the thumb and read out by assistive technology. */
  readonly displayWith = input<(value: number) => string>((value) => String(value));
  readonly ariaLabel = input('', { alias: 'aria-label' });
  readonly ariaLabelledby = input('', { alias: 'aria-labelledby' });
  /** Names of the two thumbs of a range slider, added to `aria-label`. */
  readonly startLabel = input('Minimum');
  readonly endLabel = input('Maximum');
  readonly value = model<T>();
  /** Fires when a drag ends or a key press settles, with the value at that point. */
  readonly valueCommitted = output<T>();

  readonly isDragging = signal(false);
  protected readonly activeThumb = signal(-1);
  private readonly formDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  private readonly bounds = computed(() => {
    const lower = this.min();
    return { lower, upper: Math.max(this.max(), lower) };
  });

  /** Lower and upper value after clamping. A single slider keeps its one thumb at the upper end. */
  private readonly pair = computed<SliderRange>(() => {
    const { lower } = this.bounds();
    const value = this.value();
    if (this.range()) {
      const [first, second] = Array.isArray(value) ? value : [lower, this.bounds().upper];
      return [this.clamp(Math.min(first, second)), this.clamp(Math.max(first, second))];
    }
    return [lower, this.clamp(typeof value === 'number' ? value : lower)];
  });

  protected readonly startFraction = computed(() => this.fractionOf(this.pair()[0]));
  protected readonly endFraction = computed(() => this.fractionOf(this.pair()[1]));

  protected readonly thumbs = computed<SliderThumb[]>(() => {
    const [low, high] = this.pair();
    const { lower, upper } = this.bounds();
    const label = this.ariaLabel() || null;
    const labelledBy = this.ariaLabelledby();
    const make = (index: number, value: number, min: number, max: number, name: string | null): SliderThumb => {
      const id = `${this.baseId}-thumb-${index}`;
      return {
        index, value, min, max, id,
        fraction: this.fractionOf(value),
        text: this.displayWith()(value),
        // A range names each thumb: "<label> Minimum". With an external label, the thumb adds its own.
        label: name ? [label, name].filter(Boolean).join(' ') : label,
        labelledBy: labelledBy ? (name ? `${labelledBy} ${id}` : labelledBy) : null,
      };
    };
    return this.range()
      ? [make(0, low, lower, high, this.startLabel()), make(1, high, low, upper, this.endLabel())]
      : [make(0, high, lower, upper, null)];
  });

  protected readonly ticks = computed(() => {
    if (!this.showTicks() || this.step() <= 0) return [];
    const { lower, upper } = this.bounds();
    const count = Math.floor((upper - lower) / this.step());
    if (count < 1 || count > MAX_TICKS) return [];
    return Array.from({ length: count + 1 }, (_, index) => {
      const fraction = this.fractionOf(lower + index * this.step());
      return { fraction, active: fraction >= this.startFraction() && fraction <= this.endFraction() };
    });
  });

  protected readonly hostClasses = computed(() => [
    'kin-slider',
    `kin-slider--${this.color()}`,
    `kin-slider--${this.size()}`,
    this.range() ? 'kin-slider--range' : '',
    this.showLabel() ? 'kin-slider--labeled' : '',
    this.isDragging() ? 'kin-slider--dragging' : '',
    this.isDisabled() ? 'kin-slider--disabled' : '',
  ].filter(Boolean).join(' '));

  private onChange: (value: T | undefined) => void = () => {};
  private onTouched: () => void = () => {};

  override writeValue(value: T | undefined): void {
    this.value.set(value);
  }

  override registerOnChange(fn: (value: T | undefined) => void): void {
    this.onChange = fn;
  }

  override registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  override setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }

  protected markTouched(): void {
    this.onTouched();
  }

  // ── Keyboard and assistive technology: the hidden native range inputs ─────────
  protected onNativeInput(index: number, event: Event): void {
    const native = event.target as HTMLInputElement;
    this.setThumb(index, native.valueAsNumber);
    // The input may hold a value the slider clamped or snapped, so write the result back.
    native.value = String(this.thumbs()[index]?.value ?? native.value);
  }

  protected onNativeChange(): void {
    this.commit();
  }

  // ── Pointer: press or drag anywhere on the control ────────────────────────────
  protected onPointerDown(event: PointerEvent): void {
    if (this.isDisabled() || event.button !== 0) return;
    const index = this.pickThumb(this.fractionAt(event));
    this.activeThumb.set(index);
    this.isDragging.set(true);
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.moveThumb(index, event);
    this.natives()[index]?.nativeElement.focus({ preventScroll: true });
    event.preventDefault();
  }

  protected onPointerMove(event: PointerEvent): void {
    if (this.isDragging()) this.moveThumb(this.activeThumb(), event);
  }

  protected onPointerEnd(event: PointerEvent): void {
    if (!this.isDragging()) return;
    this.isDragging.set(false);
    this.activeThumb.set(-1);
    const target = event.currentTarget as HTMLElement;
    if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
    this.commit();
  }

  private moveThumb(index: number, event: PointerEvent): void {
    const { lower, upper } = this.bounds();
    this.setThumb(index, lower + this.fractionAt(event) * (upper - lower));
  }

  /** The thumb closest to the press. When both sit together, the press side decides. */
  private pickThumb(fraction: number): number {
    if (!this.range()) return 0;
    const [low, high] = [this.startFraction(), this.endFraction()];
    if (low === high) return fraction > high ? 1 : 0;
    return Math.abs(fraction - low) <= Math.abs(fraction - high) ? 0 : 1;
  }

  /** Where a pointer is along the travel of the thumb centre, from 0 to 1. */
  private fractionAt(event: PointerEvent): number {
    const control = this.control().nativeElement;
    const rect = control.getBoundingClientRect();
    const thumb = control.querySelector<HTMLElement>('.kin-slider__thumb')?.offsetWidth ?? 0;
    const travel = rect.width - thumb;
    if (travel <= 0) return 0;
    const distance = getComputedStyle(control).direction === 'rtl'
      ? rect.right - event.clientX
      : event.clientX - rect.left;
    return Math.min(Math.max((distance - thumb / 2) / travel, 0), 1);
  }

  // ── Value ─────────────────────────────────────────────────────────────────────
  /** `index` is the position in `thumbs()`: a single slider has one thumb, at index 0. */
  private setThumb(index: number, raw: number): void {
    if (this.isDisabled() || !Number.isFinite(raw)) return;
    const snapped = this.snap(raw);
    const [low, high] = this.pair();
    let next: SliderValue;
    if (this.range()) {
      next = index === 0 ? [Math.min(snapped, high), high] : [low, Math.max(snapped, low)];
      if (next[0] === low && next[1] === high) return;
    } else {
      if (snapped === high) return;
      next = snapped;
    }
    this.value.set(next as T);
    this.onChange(next as T);
  }

  private commit(): void {
    const value = this.range() ? [...this.pair()] : this.pair()[1];
    this.valueCommitted.emit(value as T);
  }

  private snap(raw: number): number {
    const { lower } = this.bounds();
    const step = this.step() > 0 ? this.step() : 1;
    const snapped = lower + Math.round((raw - lower) / step) * step;
    return this.clamp(Number(snapped.toFixed(Math.max(decimalsOf(step), decimalsOf(lower)))));
  }

  private clamp(value: number): number {
    const { lower, upper } = this.bounds();
    return Math.min(Math.max(value, lower), upper);
  }

  private fractionOf(value: number): number {
    const { lower, upper } = this.bounds();
    return upper === lower ? 0 : (value - lower) / (upper - lower);
  }
}
