# Infinite Scroll

`kin-infinite-scroll` requests another page when the bottom of the projected content approaches the scroll viewport. It shows a loader below the existing items and gives readers a keyboard-accessible **Load more** button.

## Basic usage

Import `InfiniteScrollComponent` from `@thehoperitual/ui/infinite-scroll` and add it to the consuming standalone component’s `imports`.

```html
<kin-infinite-scroll [loading]="loading()" [hasMore]="hasMore()" (loadMore)="loadNextPage()">
  <ul>
    @for (item of items(); track item.id) {
    <li>{{ item.title }}</li>
    }
  </ul>
</kin-infinite-scroll>
```

Set `loading` to `true` before awaiting the next page. Append the results, update `hasMore` from the response, and clear `loading` in `finally`. Guard your handler against concurrent requests. For cursor pagination, advance the cursor only after success.

## Custom loader

Declare an Angular template and pass it to `[loader]`. Its content appears at the bottom while `loading` is true. The component announces `loadingLabel` in a live region. Keep custom loader markup visual and free of focusable controls.

```html
<ng-template #nextPageLoader>
  <span>Fetching the next set of results…</span>
</ng-template>

<kin-infinite-scroll
  [loader]="nextPageLoader"
  loadingLabel="Fetching the next set of results…"
  [loading]="loading()"
  [hasMore]="hasMore()"
  (loadMore)="loadNextPage()"
>
  <!-- Render items here. -->
</kin-infinite-scroll>
```

## Scroll containers and retries

The component uses the browser viewport by default. For an overflow container, pass its element reference to `[scrollRoot]` and place the component inside it. Give the scroll container a visible focus indicator, an accessible name, and `tabindex="0"` so keyboard users can scroll it. `loadDistance` sets how many pixels ahead of the bottom to request a page.

Set `[autoLoad]="false"` for button-only loading. On a request failure, show the error, pause automatic loading, and let the button retry the same page. Resume automatic loading after success and set `hasMore` to `false` when pagination ends. If the first page is empty, render your own empty state outside the component.

| API             | Default               | Purpose                                                        |
| --------------- | --------------------- | -------------------------------------------------------------- |
| `loading`       | `false`               | Shows the loader and blocks further requests while true.       |
| `hasMore`       | `true`                | Controls whether the next page can be requested.               |
| `autoLoad`      | `true`                | Requests a page when the bottom enters the load area.          |
| `scrollRoot`    | `null`                | Scrollable ancestor element. `null` uses the browser viewport. |
| `loadDistance`  | `120`                 | Preload distance in pixels. Use `0` to wait for the bottom.    |
| `loader`        | Built-in spinner      | Optional `TemplateRef<unknown>` for the loading state.         |
| `loadingLabel`  | `Loading more items…` | Loading announcement and built-in loader text.                 |
| `loadMoreLabel` | `Load more`           | Label for the manual button.                                   |
| `endLabel`      | `All items loaded`    | Text shown when there are no more pages.                       |
| `loadMore`      | —                     | Emits when an automatic or manual request is ready to start.   |
