import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';
import { ButtonComponent } from '@thehoperitual/ui/button';
import { CheckboxComponent } from '@thehoperitual/ui/checkbox';
import { IconComponent } from '@thehoperitual/ui/icon';
import { KinSelectComponent, KinSelectOptionComponent } from '@thehoperitual/ui/select';

@Component({
  selector: 'app-root',
  imports: [
    ButtonComponent, CheckboxComponent, IconComponent, KinSelectComponent,
    KinSelectOptionComponent, ReactiveFormsModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="preview">
      <h1>The Hope Ritual UI consumer</h1>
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
