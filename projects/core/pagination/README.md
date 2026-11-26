# Pagination (`@thehoperitual/ui/pagination`)

Provide a navigational interface for large lists of data.

## Features

- Fully accessible \`<nav aria-label="Pagination">\` wrapper
- Automatic page truncation and ellipsis logic
- Accessible keyboard navigation and ARIA current page indicators
- Customizable page size and sibling counts

## Example

\`\`\`html
<kin-pagination
[totalItems]="120"
[currentPage]="currentPage"
[pageSize]="10"
(pageChange)="onPageChange($event)">
</kin-pagination>
\`\`\`

## API

### PaginationComponent

**Inputs:**

- \`totalItems\`: \`number\` (required) - Total number of items in the dataset.
- \`currentPage\`: \`number\` (default \`1\`) - Currently active page.
- \`pageSize\`: \`number\` (default \`10\`) - Number of items per page.
- \`maxItemsCount\`: \`number\` (default \`5\`) - Number of pages to show at a time.

**Outputs:**

- \`pageChange\`: \`EventEmitter<number>\` - Emitted when the user clicks a page button or prev/next buttons.
