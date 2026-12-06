import {clsx, type ClassValue} from 'clsx';

/** Compose ordinary class names; styling and override precedence belong to CSS. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
