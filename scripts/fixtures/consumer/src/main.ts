import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';
import { ButtonComponent } from '@kinetic-ui/core/button';
import { CheckboxComponent } from '@kinetic-ui/core/checkbox';
import { IconComponent } from '@kinetic-ui/core/icon';
import { KinSelectComponent, KinSelectOptionComponent } from '@kinetic-ui/core/select';

@Component({
  selector: 'app-root',
  imports: [
    ButtonComponent, CheckboxComponent, IconComponent, KinSelectComponent,
    KinSelectOptionComponent, ReactiveFormsModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="preview">
      <h1>Kinetic UI consumer</h1>
      <kin-checkbox label="Disabled checkbox" [formControl]="control" />
      <kin-select aria-label="Country" [(value)]="country">
        <kin-select-option value="in" label="India">India</kin-select-option>
      </kin-select>
      <button kinButton type="button" aria-label="Save"><kin-icon>done</kin-icon></button>
    </main>
  `,
})
class App {
  readonly control = new FormControl({ value: true, disabled: true }, { nonNullable: true });
  readonly country = signal<string | undefined>('in');
}

void bootstrapApplication(App);
