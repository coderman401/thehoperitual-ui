export interface KinBottomSheetConfig<D = unknown> {
  /** Accessible name when the dialog has no referenced heading. */
  ariaLabel?: string;
  /** ID of the visible heading that names the dialog. */
  ariaLabelledBy?: string;
  data?: D;
  hasBackdrop?: boolean;
  backdropClass?: string;
  panelClass?: string;
  hostClass?: string;
  disableClose?: boolean;
  closeOnEsc?: boolean;
  enterAnimationDuration?: number;
  exitAnimationDuration?: number;
  customHeight?: string;
  size?: 'sm' | 'md' | 'lg' | 'fullscreen';
  customWidth?: string;
}
