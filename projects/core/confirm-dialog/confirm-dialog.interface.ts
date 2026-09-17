import { ButtonColor, ButtonSize, ButtonVariant } from "@kinetic-ui/core/button";

export interface ButtonConfig {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  roundCorner?: boolean;
  text: string;
}

export interface KinConfirmDialogData {
  title: string;
  message: string;
  icon?: string;
  iconColor?: 'primary' | 'danger' | 'success' | 'warning' | 'neutral';
  confirmButtonConfig?: ButtonConfig;
  cancelButtonConfig?: ButtonConfig;
}
