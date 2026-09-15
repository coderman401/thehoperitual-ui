export interface KinBottomSheetConfig<D = any> {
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
