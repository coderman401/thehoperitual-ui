import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormField, form } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';
import { CheckboxComponent } from './checkbox.component';

@Component({
  imports: [CheckboxComponent, FormField, FormsModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form>
      <kin-checkbox label="Reactive" name="reactive" [formControl]="reactive" />
      <kin-checkbox label="Template" name="template" [(ngModel)]="templateValue" />
      <kin-checkbox label="Signal form" [formField]="signalForm.checked" />
      <kin-checkbox label="Model" name="model" [(checked)]="modelValue" />
    </form>
  `,
})
class TestHost {
  readonly reactive = new FormControl({ value: true, disabled: true }, { nonNullable: true });
  readonly templateValue = signal(false);
  readonly formValue = signal({ checked: false });
  readonly signalForm = form(this.formValue);
  readonly modelValue = signal(false);
}

describe('CheckboxComponent', () => {
  it('disables the native checkbox and excludes it from submitted values', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const formElement = (fixture.nativeElement as HTMLElement).querySelector('form')!;
    const input = formElement.querySelector<HTMLInputElement>('input[name="reactive"]')!;
    expect(input.disabled).toBe(true);
    expect(input.checked).toBe(true);
    expect(new FormData(formElement).has('reactive')).toBe(false);
    input.click();
    expect(input.checked).toBe(true);

    fixture.componentInstance.reactive.enable();
    await fixture.whenStable();
    expect(input.disabled).toBe(false);
    expect(new FormData(formElement).has('reactive')).toBe(true);
    input.click();
    expect(fixture.componentInstance.reactive.value).toBe(false);
  });

  it('propagates user input across template, signal-form and model bindings', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const host = fixture.componentInstance;
    const root = fixture.nativeElement as HTMLElement;

    for (const label of ['Template', 'Signal form', 'Model']) {
      root.querySelector<HTMLInputElement>(`kin-checkbox[label="${label}"] input`)!.click();
    }
    await fixture.whenStable();

    expect(host.templateValue()).toBe(true);
    expect(host.formValue().checked).toBe(true);
    expect(host.modelValue()).toBe(true);
  });
});
