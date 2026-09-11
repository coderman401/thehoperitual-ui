# Card

A flexible surface container for grouping related content, actions, and media. Supports multiple visual variants, elevations, and interactive states.

## Import

```typescript
import { CardComponent } from '@kinetic-ui/core/card';

@Component({
  imports: [CardComponent],
})
export class MyComponent {}
```

## Basic Usage

```html
<kin-card variant="elevated" padding="lg">
  <div card-header>
    <h3 class="card-title">Card Title</h3>
    <p class="card-subtitle">Card Subtitle</p>
  </div>
  
  <p>Main content of the card.</p>
  
  <div card-footer>
    <button kinbutton>Action</button>
  </div>
</kin-card>
```

## Slots

The card provides semantic slots for structuring content consistently:
- `[card-media]`: For flush images at the top of the card.
- `[card-header]`: Formats `.card-title` and `.card-subtitle` with standard spacing.
- `[card-footer]`: Adds a top border and aligns action buttons.

## API

### Inputs

| Name | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'elevated' \| 'outlined' \| 'glass'` | `'elevated'` | The visual style of the card surface. |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Controls the internal padding of the card. |
| `elevation` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | The shadow depth (only applies to elevated variant). |
| `radius` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | The border radius of the card corners. |
| `interactive` | `boolean` | `false` | Enables hover and active (pressed) states with transitions. |
| `fullHeight` | `boolean` | `false` | Sets the card height to `100%`. |


## Accessibility
- Uses semantic DOM structure and groups related visual information into a single element.
- Provides a logical tab order for interactive child elements.
