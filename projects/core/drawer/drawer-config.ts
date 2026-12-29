export type KinDrawerSide = 'start' | 'end';
export type KinDrawerSize = 'sm' | 'md' | 'lg' | 'fullscreen';

export interface KinDrawerConfig<D = unknown> {
  /** Edge the drawer slides in from. `start` is the left edge in left-to-right pages. */
  side?: KinDrawerSide;
  /** Width of the drawer. Every size fills the width of a small screen. */
  size?: KinDrawerSize;
  /** Passed to the component through `KIN_DRAWER_DATA`. */
  data?: D;
  /** Accessible name when no visible heading names the drawer. */
  ariaLabel?: string;
  /** ID of the visible heading that names the drawer. */
  ariaLabelledBy?: string;
  /** Dim the page behind the drawer. */
  hasBackdrop?: boolean;
  /** Ignore Escape and backdrop clicks, so only your own buttons close the drawer. */
  disableClose?: boolean;
  /** Close when Escape is pressed. */
  closeOnEsc?: boolean;
  /** Class added to the drawer panel. */
  panelClass?: string;
}
