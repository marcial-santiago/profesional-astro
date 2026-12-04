export const MINIMUM_SERVICE_PRICE = 150;

export function getServicePrice(price?: number | null): number {
  const amount = Number(price ?? MINIMUM_SERVICE_PRICE);
  return Number.isFinite(amount)
    ? Math.max(MINIMUM_SERVICE_PRICE, amount)
    : MINIMUM_SERVICE_PRICE;
}
