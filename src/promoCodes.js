export const promoCodes = [
  { code: 'FRAME10', type: 'percent', value: 10, minimumSubtotal: 0 },
  { code: 'FRAME500', type: 'fixed', value: 500, minimumSubtotal: 10000 },
];

export function findPromoCode(code) {
  const normalizedCode = code.trim().toUpperCase();
  return promoCodes.find(promo => promo.code === normalizedCode);
}

export function calculatePromoDiscount(promo, subtotal) {
  if (!promo || subtotal < promo.minimumSubtotal) return 0;

  const discount = promo.type === 'percent'
    ? Math.round(subtotal * promo.value) / 100
    : promo.value;

  return Math.min(subtotal, discount);
}
