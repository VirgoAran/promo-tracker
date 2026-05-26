import { supermarkets } from '../data/supermarkets';

export function ProductCard({ product, priceData, isFavorite, onToggleFavorite }) {
  const productPrices = priceData?.[product.id];

  if (!productPrices) return null;

  const hasAnyPromo = Object.values(productPrices.prices).some(p => p.isPromo);

  return (
    <div className="product-card" id={`product-card-${product.id}`}>
      <div className="product-card-header">
        <div className="product-card-info">
          <span className="product-card-emoji">{product.icon}</span>
          <div className="product-card-details">
            <div className="product-card-name" title={product.name}>
              {product.name}
            </div>
            <div className="product-card-unit">
              por {product.unit}
              {hasAnyPromo && (
                <span
                  style={{
                    marginLeft: '8px',
                    padding: '1px 6px',
                    borderRadius: '9999px',
                    background: 'var(--gradient-promo)',
                    color: 'white',
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    letterSpacing: '0.5px',
                  }}
                >
                  🏷️ PROMO
                </span>
              )}
            </div>
          </div>
        </div>
        <button
          className="product-card-fav"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          {isFavorite ? '⭐' : '☆'}
        </button>
      </div>

      <div className="product-card-prices">
        {supermarkets.map((market) => {
          const price = productPrices.prices[market.id];
          const isLowest = market.id === productPrices.lowestSupermarket;

          return (
            <div
              key={market.id}
              className={`price-cell ${isLowest ? 'lowest' : ''}`}
            >
              <span
                className="price-cell-market"
                style={{ color: market.textColor }}
              >
                {market.logo} {market.shortName}
              </span>

              <span className="price-cell-value">
                R$ {price.finalPrice.toFixed(2).replace('.', ',')}
              </span>

              {price.isPromo && (
                <>
                  <span className="price-cell-original">
                    R$ {price.regularPrice.toFixed(2).replace('.', ',')}
                  </span>
                  <span className="price-cell-promo-tag">
                    -{price.discountPercent}%
                  </span>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
