import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { IconComponent } from '@thehoperitual/ui/icon';

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type AvatarShape = 'square' | 'circle';
export type AvatarColor = 'primary' | 'secondary' | 'success' | 'warning' | 'danger';

@Component({
  imports: [IconComponent],
  selector: 'kin-avatar',
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.scss'],
  host: {
    '[class]': 'hostClasses()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class AvatarComponent {
  readonly size = input<AvatarSize>('md');
  readonly shape = input<AvatarShape>('circle');
  readonly color = input<AvatarColor | undefined>(undefined);
  readonly image = input<string | undefined>(undefined);
  readonly alt = input<string>('');
  readonly icon = input<string | undefined>(undefined);
  readonly label = input<string | undefined>(undefined);

  readonly onImageError = output<Event>();

  // Internal state for fallback UI
  readonly imageFailed = signal(false);

  readonly hostClasses = computed(() =>
    [
      'kin-avatar',
      `kin-avatar--${this.size()}`,
      `kin-avatar--${this.shape()}`,
      this.color() ? `kin-avatar--${this.color()}` : '',
    ]
      .filter(Boolean)
      .join(' '),
  );

  handleImageError(event: Event): void {
    this.imageFailed.set(true);
    this.onImageError.emit(event);
  }
}
