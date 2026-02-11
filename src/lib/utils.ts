export function formatPrice(price: number): string {
  return price.toLocaleString('en-US');
}

export function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
