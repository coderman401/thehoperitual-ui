import { KinAlertColor } from '@kinetic-ui/core/alert';

export type KinToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'center';

export type KinToastMode = 'stacked' | 'expanded';

export interface KinToastConfig {
  /** The position of the toast on the screen. Default is 'top-right' */
  position?: KinToastPosition;

  /** The layout mode. 'stacked' collapses toasts, 'expanded' shows them all. Default is 'stacked' */
  mode?: KinToastMode;

  /** Gap between expanded toasts in the stack (CSS value). Default is '0.75rem' */
  stackGap?: string;

  /** Max visible toasts when stack is expanded. Default is 3, max is 8 */
  stackVisibleLimit?: number;

  /** Optional title for the toast */
  title?: string;

  /** Color semantic for the toast. Default is 'neutral' */
  color?: KinAlertColor;

  /** Whether the toast can be dismissed manually. Default is true */
  dismissable?: boolean;

  /** Whether to show a close icon when dismissable. Default is true */
  closeIcon?: boolean;

  /** Auto-dismiss duration in milliseconds. 0 means infinite. Default is 3000 */
  duration?: number;

  /** Fixed width for the toast (CSS value). Default is '24rem' */
  width?: string;
}
