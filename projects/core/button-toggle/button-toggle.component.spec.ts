import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormField, form } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';
import { ButtonToggleComponent } from './button-toggle.component';
import { ButtonToggleGroupComponent } from './button-toggle-group.component';

@Component({
  imports: [ButtonToggleGroupComponent, ButtonToggleComponent, FormField, FormsModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <kin-button-toggle-group id="single" aria-label="Single" [(value)]="single">
      <kin-button-toggle value="a">A</kin-button-toggle>
      <kin-button-toggle value="b">B</kin-button-toggle>
      <kin-button-toggle value="c" [disabled]="true">C</kin-button-toggle>
    </kin-button-toggle-group>

    <kin-button-toggle-group id="multi" aria-label="Multi" multiple [(value)]="multi">
      <kin-button-toggle value="x">X</kin-button-toggle>
      <kin-button-toggle value="y">Y</kin-button-toggle>
      <kin-button-toggle value="z">Z</kin-button-toggle>
    </kin-button-toggle-group>

    <kin-button-toggle-group id="reactive" aria-label="Reactive" [formControl]="reactive">
      <kin-button-toggle value="a">A</kin-button-toggle>
      <kin-button-toggle value="b">B</kin-button-toggle>
    </kin-button-toggle-group>

    <kin-button-toggle-group id="template" aria-label="Template" multiple [(ngModel)]="template">
      <kin-button-toggle value="a">A</kin-button-toggle>
      <kin-button-toggle value="b">B</kin-button-toggle>
    </kin-button-toggle-group>

    <kin-button-toggle-group id="signal" aria-label="Signal form" [formField]="signalForm.size">
      <kin-button-toggle value="s">S</kin-button-toggle>
      <kin-button-toggle value="m">M</kin-button-toggle>
    </kin-button-toggle-group>
  `,
})
class TestHost {
  readonly single = signal<unknown>('a');
  readonly multi = signal<unknown>(['x']);
  readonly reactive = new FormControl<string | null>('a');
  readonly template = signal<string[]>([]);
  readonly formValue = signal({ size: 's' });
  readonly signalForm = form(this.formValue);
}

function setup() {
  const fixture = TestBed.createComponent(TestHost);
  const root = fixture.nativeElement as HTMLElement;
  const inputs = (id: string) =>
    Array.from(root.querySelectorAll<HTMLInputElement>(`#${id} .kin-button-toggle__native`));
  const toggle = (id: string, index: number) => {
    const element = inputs(id)[index];
    if (!element) throw new Error(`No toggle ${index} in #${id}`);
    return element;
  };
  return { fixture, host: fixture.componentInstance, root, inputs, toggle };
}

describe('ButtonToggleGroupComponent', () => {
  it('renders radios for one choice and checkboxes for several', async () => {
    const { fixture, root, inputs, toggle } = setup();
    await fixture.whenStable();

    expect(root.querySelector('#single')!.getAttribute('role')).toBe('radiogroup');
    expect(root.querySelector('#multi')!.getAttribute('role')).toBe('group');
    expect(inputs('single').map((input) => input.type)).toEqual(['radio', 'radio', 'radio']);
    expect(inputs('multi').map((input) => input.type)).toEqual(['checkbox', 'checkbox', 'checkbox']);
    expect(inputs('single').map((input) => input.checked)).toEqual([true, false, false]);
  });

  it('keeps one toggle on in single mode', async () => {
    const { fixture, host, inputs, toggle } = setup();
    await fixture.whenStable();

    toggle('single', 1).click();
    await fixture.whenStable();

    expect(host.single()).toBe('b');
    expect(inputs('single').map((input) => input.checked)).toEqual([false, true, false]);
  });

  it('adds and removes values in multi mode', async () => {
    const { fixture, host, inputs, toggle } = setup();
    await fixture.whenStable();

    toggle('multi', 2).click();
    await fixture.whenStable();
    expect(host.multi()).toEqual(['x', 'z']);

    toggle('multi', 0).click();
    await fixture.whenStable();
    expect(host.multi()).toEqual(['z']);
  });

  it('disables a single toggle natively', async () => {
    const { fixture, host, inputs, toggle } = setup();
    await fixture.whenStable();

    expect(toggle('single', 2).disabled).toBe(true);
    toggle('single', 2).click();
    await fixture.whenStable();
    expect(host.single()).toBe('a');
  });

  it('works with reactive forms, including disabling', async () => {
    const { fixture, host, inputs, toggle } = setup();
    await fixture.whenStable();
    expect(toggle('reactive', 0).checked).toBe(true);

    toggle('reactive', 1).click();
    await fixture.whenStable();
    expect(host.reactive.value).toBe('b');

    host.reactive.disable();
    await fixture.whenStable();
    expect(inputs('reactive').every((input) => input.disabled)).toBe(true);
  });

  it('works with template-driven forms', async () => {
    const { fixture, host, inputs, toggle } = setup();
    await fixture.whenStable();

    toggle('template', 0).click();
    toggle('template', 1).click();
    await fixture.whenStable();
    expect(host.template()).toEqual(['a', 'b']);
  });

  it('works with signal forms', async () => {
    const { fixture, host, inputs, toggle } = setup();
    await fixture.whenStable();
    expect(toggle('signal', 0).checked).toBe(true);

    toggle('signal', 1).click();
    await fixture.whenStable();
    expect(host.formValue().size).toBe('m');

    host.formValue.set({ size: 's' });
    await fixture.whenStable();
    expect(toggle('signal', 0).checked).toBe(true);
  });
});
