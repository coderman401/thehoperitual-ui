export interface KinDialogConfig<D = unknown> {
  /** Accessible name when the dialog has no referenced heading. */
  ariaLabel?: string;
  /** ID of the visible heading that names the dialog. */
  ariaLabelledBy?: string;
  /** Data to inject into the modal component */
  data?: D | null;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'fullscreen';
  /** Custom width overriding the size variant */
  customWidth?: string;
  /** Custom height overriding the default behavior */
  customHeight?: string;
  /** Prevent closing on backdrop click or ESC */
  disableClose?: boolean;
  /** Whether modal should be closed via ESC (defaults to true unless disableClose is true) */
  closeOnEsc?: boolean;
  /** Whether to show a close icon in the header */
  showCloseIcon?: boolean;
  /** Custom class for the backdrop */
  backdropClass?: string;
  /** Custom class for the overlay pane (container) */
  panelClass?: string;
  // NEW — applies to the dynamic component's root
  hostClass?: string;
  /** Duration in ms for the enter animation (e.g., 200) */
  enterAnimationDuration?: number;
  /** Duration in ms for the exit animation (e.g., 200) */
  exitAnimationDuration?: number;
  /** Whether to show the backdrop (defaults to true) */
  hasBackdrop?: boolean;
  /** Position of the dialog */
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}
