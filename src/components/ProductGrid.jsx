import { supermarkets } from '../data/supermarkets';
import { ProductCard } from './ProductCard';

export function ProductGrid({
  products,
  priceData,
  viewMode,
  favorites,
  onToggleFavorite,
}) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🔍</div>
        <div className="empty-state-title">Nenhum produto encontrado</div>
        <div className="empty-state-subtitle">
          Tente buscar por outro termo ou selecione outra categoria
        </div>
      </div>
    );
  }

  if (viewMode === 'table') {
    return (
      <div className="table-container">
        <table className="price-table">
          <thead>
            <tr>
              <th className="product-col">Produto / Categoria</th>
              {supermarkets.map((market) => (
                <th key={market.id} className="market-col">
                  <div className="market-header">
                    <span className="market-header-logo">{market.logo}</span>
                    <span
                      className="market-header-name"
                      style={{ color: market.textColor }}
                    >
                      {market.shortName}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const productPrices = priceData?.[product.id];
              if (!productPrices) return null;

              return (
                <tr key={product.id}>
                  <td className="product-col">
                    <div className="table-product-name">
                      <span>{product.icon}</span>
                      <div>
                        <div style={{ fontWeight: 600 }}>{product.name}</div>
                        <div
                          style={{
                            fontSize: '0.7rem',
                            color: 'var(--text-muted)',
                          }}
                        >
                          por {product.unit}
                        </div>
                      </div>
                    </div>
                  </td>
                  {supermarkets.map((market) => {
                    const price = productPrices.prices[market.id];
                    const isLowest =
                      market.id === productPrices.lowestSupermarket;

                    return (
                      <td key={market.id} className="price-col">
                        <div>
                          <span
                            className={`table-price-value ${
                              isLowest ? 'lowest' : ''
                            } ${price.isPromo ? 'promo' : ''}`}
                          >
                            R$ {price.finalPrice.toFixed(2).replace('.', ',')}
                          </span>
                          {isLowest && (
                            <span className="table-lowest-badge">MENOR</span>
                          )}
                          {price.isPromo && (
                            <span className="table-promo-badge">
                              -{price.discountPercent}%
                            </span>
                          )}
                        </div>
                        {price.isPromo && (
                          <div className="table-price-original">
                            R${' '}
                            {price.regularPrice.toFixed(2).replace('.', ',')}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  // Card View (default)
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          priceData={priceData}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
