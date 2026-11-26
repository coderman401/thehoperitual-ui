# Toast

The Toast module provides `KinToastService` for dynamically generating stackable notifications, built upon `kin-alert` and Angular CDK Overlay.

## API

### `KinToastService`

A singleton service (`providedIn: 'root'`) to programmatically trigger toast notifications.

```ts
import { KinToastService } from '@thehoperitual/ui/toast';

export class MyComponent {
  private toast = inject(KinToastService);

  showSuccess() {
    this.toast.success('Your account is now ready.', {
      title: 'Account Activated',
    });
  }
}
```

#### Methods

- `show(message: string, config?: KinToastConfig): KinToastRef`
- `success(message: string, config?): KinToastRef`
- `error(message: string, config?): KinToastRef`
- `info(message: string, config?): KinToastRef`
- `warning(message: string, config?): KinToastRef`

### `KinToastConfig`

| Property | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | `''` | Bold title above the message |
| `position` | `KinToastPosition` | `'top-right'` | Screen position |
| `mode` | `'stacked' \| 'expanded'` | `'stacked'` | Layout mode |
| `stackGap` | `string` | `'0.75rem'` | Gap between toasts when expanded |
| `stackVisibleLimit` | `number` | `3` | Max visible toasts in stack (1–8) |
| `width` | `string` | `'24rem'` | Fixed width of toast cards |
| `color` | `KinAlertColor` | `'neutral'` | Semantic color |
| `dismissible` | `boolean` | `true` | Shows close button |
| `closeIcon` | `boolean` | `true` | Render close icon |
| `duration` | `number` | `3000` | Auto-dismiss ms (0 = infinite). Timer pauses on hover. |

### `KinToastRef`

- `id: string` — Unique identifier
- `dismiss(): void` — Programmatically close the toast
- `afterDismissed$: Observable<void>` — Emits when the toast is closed

## Behaviour

### Stacked Mode
- Toasts collapse into a "deck of cards" with only the newest on top.
- Older toasts peek behind the front card with decreasing scale and opacity.
- Hovering or focusing the stack **expands** all visible toasts with the configured `stackGap`.
- Hovering **pauses** all auto-dismiss timers; leaving resumes them.
- `stackVisibleLimit` controls how many toasts are shown (default 3, max 8). Older toasts beyond the limit are hidden.

### Animations
- **Top positions**: toasts slide in from above, exit by sliding up.
- **Bottom positions**: toasts slide in from below, exit by sliding down.
- **Center**: fade + scale in/out.
- Stack expand/collapse transitions smoothly using CSS transforms.

## Accessibility
Uses `kin-alert` internally, which maps colors to the appropriate `role="alert"` or `role="status"`. Screen readers will announce newly appended toasts.
