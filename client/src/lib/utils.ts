import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function convertToCurrencyFormat(price: number): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    currencyDisplay: "code",
  }).format(price);
}

const drVetterBlue = 217;

export function createVetterBlueHSL(
  props: { lightness: number; saturation: number } = {
    lightness: 85,
    saturation: 40,
  }
) {
  return `hsl(${drVetterBlue}, ${props.saturation}%, ${props.lightness}%)`;
}

export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number = 300
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

export function debounceFactory<F extends (...args: any[]) => void>(
  func: F,
  timeout = 300
): F {
  let timer: NodeJS.Timeout;
  return function (this: any, ...args: any[]) {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), timeout);
  } as F;
}
