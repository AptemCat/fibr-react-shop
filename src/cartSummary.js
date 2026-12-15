import { calculateDiscount, products } from './products.js';
import { calculatePromoDiscount, findPromoCode } from './promoCodes.js';

export function summarizeCart(cart, promoCode) {
  const items = products.filter(product => cart[product.id] > 0).map(product => ({
    productId: product.id,
    name: product.name,
    quantity: cart[product.id],
    unitPrice: product.price - calculateDiscount(product.price, product.discount),
  }));
  const subtotal = items.reduce((sum, item) => sum + Math.round(item.unitPrice * 100) * item.quantity, 0) / 100;
  const discount = calculatePromoDiscount(findPromoCode(promoCode), subtotal);
  const total = (Math.round(subtotal * 100) - Math.round(discount * 100)) / 100;
  return { items, subtotal, discount, total };
}
