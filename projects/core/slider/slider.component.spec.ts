import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormField, form } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';
import { KinSliderComponent, type SliderRange } from './slider.component';

@Component({
  imports: [KinSliderComponent, FormField, FormsModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <kin-slider aria-label="Reactive" [formControl]="reactive" />
    <kin-slider aria-label="Template" [(ngModel)]="templateValue" />
    <kin-slider aria-label="Signal form" [formField]="signalForm.volume" />
    <kin-slider aria-label="Model" [(value)]="modelValue" [min]="10" [max]="20" [step]="2" />
    <kin-slider
      aria-label="Price"
      [range]="true"
      [(value)]="rangeValue"
      [discrete]="true"
      [showTicks]="true"
      [step]="10"
      [displayWith]="money"
    />
  `,
})
class TestHost {
  readonly reactive = new FormControl(30, { nonNullable: true });
  readonly templateValue = signal(40);
  readonly formValue = signal({ volume: 50 });
  readonly signalForm = form(this.formValue);
  readonly modelValue = signal(14);
  readonly rangeValue = signal<SliderRange>([20, 80]);
  readonly money = (value: number) => `$${value}`;
}

function rangeInputs(root: unknown): HTMLInputElement[] {
  return [...(root as HTMLElement).querySelectorAll<HTMLInputElement>('input[type="range"]')];
}

function type(input: HTMLInputElement, value: number): void {
  input.value = String(value);
  input.dispatchEvent(new Event('input'));
}

@Component({
  imports: [KinSliderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<kin-slider aria-label="Volume" [showLabel]="true" [displayWith]="percent" [value]="30" />`,
})
class LabelHost {
  readonly percent = (value: number) => `${value}%`;
}

describe('KinSliderComponent', () => {
  it('shows the value from all four bindings on native range inputs', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const [reactive, template, signalForm, model, low, high] = rangeInputs(fixture.nativeElement);

    expect(reactive!.valueAsNumber).toBe(30);
    expect(template!.valueAsNumber).toBe(40);
    expect(signalForm!.valueAsNumber).toBe(50);
    expect(model!.valueAsNumber).toBe(14);
    expect([low!.valueAsNumber, high!.valueAsNumber]).toEqual([20, 80]);
    expect(model!.min).toBe('10');
    expect(model!.max).toBe('20');
    expect(model!.step).toBe('2');
  });

  it('writes keyboard changes back through every binding', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const [reactive, template, signalForm, model] = rangeInputs(fixture.nativeElement);
    const host = fixture.componentInstance;

    type(reactive!, 35);
    type(template!, 45);
    type(signalForm!, 55);
    type(model!, 18);
    await fixture.whenStable();

    expect(host.reactive.value).toBe(35);
    expect(host.templateValue()).toBe(45);
    expect(host.formValue().volume).toBe(55);
    expect(host.modelValue()).toBe(18);
  });

  it('snaps to the step and stays inside the bounds', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const model = rangeInputs(fixture.nativeElement)[3]!;

    type(model, 15.4);
    await fixture.whenStable();
    expect(fixture.componentInstance.modelValue()).toBe(16);
    expect(model.valueAsNumber).toBe(16);

    type(model, 99);
    await fixture.whenStable();
    expect(fixture.componentInstance.modelValue()).toBe(20);
  });

  it('keeps the thumbs of a range slider in order', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const [low, high] = rangeInputs(fixture.nativeElement).slice(4) as [HTMLInputElement, HTMLInputElement];

    expect(low.max).toBe('80');
    expect(high.min).toBe('20');
    type(low, 90);
    await fixture.whenStable();
    expect(fixture.componentInstance.rangeValue()).toEqual([80, 80]);
    expect(low.valueAsNumber).toBe(80);

    type(high, 10);
    await fixture.whenStable();
    expect(fixture.componentInstance.rangeValue()).toEqual([80, 80]);
  });

  it('names each thumb and reads values through displayWith', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const [low, high] = rangeInputs(root).slice(4) as [HTMLInputElement, HTMLInputElement];

    expect(low.getAttribute('aria-label')).toBe('Price Minimum');
    expect(high.getAttribute('aria-label')).toBe('Price Maximum');
    expect(low.getAttribute('aria-valuetext')).toBe('$20');
    const labels = [...root.querySelectorAll('.kin-slider__label')].map((label) => label.textContent?.trim());
    expect(labels).toEqual(['$20', '$80']);
    expect(root.querySelectorAll('.kin-slider__tick').length).toBe(11);
  });

  it('keeps the label visible and reserves room for it with showLabel', async () => {
    const fixture = TestBed.createComponent(LabelHost);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('.kin-slider')!.classList).toContain('kin-slider--labeled');
    expect(root.querySelector('.kin-slider__label')!.textContent?.trim()).toBe('30%');
  });

  it('disables the native input from a reactive form', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    fixture.componentInstance.reactive.disable();
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    expect(rangeInputs(root)[0]!.disabled).toBe(true);
    expect(root.querySelector('.kin-slider')!.classList).toContain('kin-slider--disabled');
  });
});
