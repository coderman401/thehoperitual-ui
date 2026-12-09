# The Hope Ritual UI - Avatar

A versatile component used to represent a user, organization, or entity visually via an image, an icon, or initials (label).

## Import

```typescript
import { AvatarComponent } from '@thehoperitual/ui/avatar';

@Component({
  imports: [AvatarComponent],
})
export class MyComponent {}
```

## Accessibility

- The component visually represents an entity. If it is purely decorative, `aria-hidden` is recommended on the parent element.
- If it conveys information (e.g., user profile status), ensure adequate `aria-label` or `title` is applied on the surrounding interactive element.
- Colors used for text labels inherently abide by WCAG AA 4.5:1 contrast standards when paired with their semantic background colors.
