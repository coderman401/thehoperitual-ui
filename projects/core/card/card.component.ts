import { Component, computed, input, ViewEncapsulation } from '@angular/core';

export type CardVariant = 'elevated' | 'outlined' | 'glass';
export type CardPadding  = 'none' | 'sm' | 'md' | 'lg';
export type CardElevation  = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type CardRadius  = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'kin-card',
  standalone: true,
  styleUrls: ['./card.component.scss'],
  templateUrl: './card.component.html',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'hostClasses()',
    '[attr.tabindex]': 'interactive() ? 0 : null',
    '[attr.role]':     'interactive() ? "button" : null',
  },
})
export class CardComponent {
  readonly variant     = input<CardVariant>('elevated');
  readonly interactive = input<boolean>(false);
  readonly padding     = input<CardPadding>('md');
  readonly elevation   = input<CardElevation>('md');
  readonly radius   = input<CardRadius>('md');
  readonly fullHeight  = input<boolean>(false);

  readonly hostClasses = computed(() =>
    [
      'kin-card',
      `kin-card--${this.variant()}`,
      `kin-card--elvation-${this.elevation()}`,
      `kin-card--radius-${this.radius()}`,
      this.padding() !== 'none' ? `kin-card--pad-${this.padding()}` : '',
      this.interactive() ? 'kin-card--interactive' : '',
      this.fullHeight() ? 'kin-card--full-height' : '',
    ]
      .filter(Boolean)
      .join(' ')
  );
}
