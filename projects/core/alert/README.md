# Alert

The `kin-alert` component is an inline UI element that displays a colored notification box.

## API

### Inputs
- `color`: `'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error' | 'neutral' | 'contrast'` (default: `'neutral'`)
- `dismissible`: `boolean` (default: `false`)
- `closeIcon`: `boolean` (default: `true`). When dismissible is true, a close icon is shown.
- `duration`: `number` (default: `0`). If greater than zero, the alert will auto-dismiss after the duration in milliseconds.

### Outputs
- `dismissed`: Emitted when the alert is dismissed manually or via duration timeout.

### Content Projection
- `<ng-content>`: The main body of the alert.
- `<ng-content select="[kin-alert-icon]">`: Override the left icon.
- `<ng-content select="[kin-alert-close-icon]">`: Override the dismiss icon.

## Accessibility

- Automatically sets `role="alert"` for `error`, `warning`, and `contrast` variants.
- Automatically sets `role="status"` for all other variants.
- Provides high contrast hover and focus rings on the close button.
