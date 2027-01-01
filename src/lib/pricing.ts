export const FREE_DELIVERY_CENTS = 4000;
export const DELIVERY_FEE_CENTS = 450;
export const MAX_QTY = 20;

export function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function deliveryFor(subtotalCents: number) {
  if (subtotalCents === 0) return 0;
  return subtotalCents >= FREE_DELIVERY_CENTS ? 0 : DELIVERY_FEE_CENTS;
}
