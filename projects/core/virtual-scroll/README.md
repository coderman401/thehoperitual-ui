# Virtual Scroll

`kin-virtual-scroll` displays a long, fixed-height vertical list using Angular CDK Virtual Scroll. The CDK renders the visible rows and a small buffer, recycling views as you scroll.

## Basic usage

Include both exports in the consuming standalone component's `imports`.

```ts
import { VirtualScrollComponent, VirtualScrollItemDirective } from '@thehoperitual/ui/virtual-scroll';

readonly records = Array.from({ length: 10_000 }, (_, index) => ({
  id: index + 1,
  name: `Record ${index + 1}`,
}));

readonly trackRecord = (_index: number, record: { id: number }) => record.id;
```

```html
<kin-virtual-scroll label="Records">
  <div *kinVirtualScrollItem="let record of records; let index = index; trackBy: trackRecord">
    {{ index + 1 }}. {{ record.name }}
  </div>
</kin-virtual-scroll>
```

The viewport is `20rem` tall and each row is `48px` by default. Override the host's `block-size` in your stylesheet to resize the viewport. To use a different row height, pass `[itemSize]` in pixels and give the projected row that exact outer height, including padding and borders. Keep vertical margins at zero. Publish a new array reference when adding, removing, or reordering records.

| API                     | Description                                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `label`                 | Required accessible name for the scroll region.                                                                                      |
| `itemSize`              | Fixed row height in pixels. Defaults to `48`. Use a positive finite number.                                                          |
| `*kinVirtualScrollItem` | One row template per viewport. `of` takes a readonly array. `trackBy` is optional and accepts Angular's `TrackByFunction<T>`.        |
| Row context             | The implicit value is the current item. `index` is its zero-based index in the complete array.                                       |
| `scrolledIndexChange`   | Emits the zero-based index of the first visible item when it changes.                                                                |
| `scrollToIndex(index)`  | Jumps instantly to a valid zero-based index after the viewport is mounted. The scroll position is limited by the bottom of the list. |

For an empty state, render your message alongside the viewport or use `@if` to show either the list or the message.

Tab to the named region and use the browser's scroll keys, including Page Up and Page Down. Each rendered row exposes its position and the full list size to assistive technology. Keep persistent actions outside the viewport. If rows contain focusable controls, provide a way to reach distant records and account for focused controls when their views are recycled. Browser Find can only match mounted rows, so offer data-level search when people need to find an arbitrary record.
