import { products } from './products';
import { supermarkets } from './supermarkets';

// Seed-based pseudo-random generator for consistent prices per session
function seededRandom(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Generate realistic price variation from base price
function generatePrice(basePrice, supermarketIndex, productId) {
  const seed = productId * 100 + supermarketIndex * 17 + 42;
  const variation = seededRandom(seed);
  // Price varies ±20% from base
  const factor = 0.80 + (variation * 0.40);
  const price = basePrice * factor;
  // Round to .X0 or .X9 pattern (common in Brazilian supermarkets)
  const rounded = Math.round(price * 10) / 10;
  return Number((rounded - 0.01).toFixed(2));
}

// Determine if product is on promotion at a given supermarket
function isOnPromotion(productId, supermarketIndex) {
  const seed = productId * 7 + supermarketIndex * 13 + 99;
  return seededRandom(seed) < 0.30; // ~30% chance of promotion
}

// Generate discount percentage (10% to 35%)
function getDiscountPercent(productId, supermarketIndex) {
  const seed = productId * 31 + supermarketIndex * 19 + 7;
  const raw = seededRandom(seed);
  return Math.floor(10 + raw * 25); // 10-35%
}

// Generate all price data
export function generatePriceData() {
  const today = new Date();
  const dateStr = today.toLocaleDateString('pt-BR');

  const priceData = {};

  products.forEach(product => {
    const prices = {};
    let lowestPrice = Infinity;
    let lowestSupermarket = null;

    supermarkets.forEach((supermarket, sIndex) => {
      const regularPrice = generatePrice(product.basePrice, sIndex, product.id);
      const onPromo = isOnPromotion(product.id, sIndex);
      const discountPercent = onPromo ? getDiscountPercent(product.id, sIndex) : 0;
      const promoPrice = onPromo
        ? Number((regularPrice * (1 - discountPercent / 100)).toFixed(2))
        : null;

      const finalPrice = promoPrice || regularPrice;

      if (finalPrice < lowestPrice) {
        lowestPrice = finalPrice;
        lowestSupermarket = supermarket.id;
      }

      prices[supermarket.id] = {
        regularPrice,
        promoPrice,
        isPromo: onPromo,
        discountPercent,
        finalPrice,
        date: dateStr,
      };
    });

    priceData[product.id] = {
      productId: product.id,
      productName: product.name,
      category: product.category,
      prices,
      lowestPrice,
      lowestSupermarket,
      searchDate: dateStr,
    };
  });

  return priceData;
}

// Get price data for a single product across all supermarkets
export function getProductPrices(productId, priceData) {
  return priceData[productId] || null;
}

// Get all promotions (products that are on sale at any supermarket)
export function getPromotions(priceData) {
  const promos = [];
  Object.values(priceData).forEach(item => {
    const hasPromo = Object.values(item.prices).some(p => p.isPromo);
    if (hasPromo) {
      promos.push(item);
    }
  });
  return promos;
}

// Count total promotions
export function countPromotions(priceData) {
  let count = 0;
  Object.values(priceData).forEach(item => {
    Object.values(item.prices).forEach(p => {
      if (p.isPromo) count++;
    });
  });
  return count;
}
