import { categories, getProductsByCategory } from '../data/products';

export function CategoryFilter({ activeCategory, onCategoryChange }) {
  return (
    <div className="category-filter">
      {categories.map((cat) => {
        const count = cat.id === 'all'
          ? undefined
          : getProductsByCategory(cat.id).length;

        return (
          <button
            key={cat.id}
            id={`category-${cat.id}`}
            className={`category-chip ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat.id)}
            style={
              activeCategory === cat.id
                ? { background: cat.color, borderColor: cat.color }
                : {}
            }
          >
            <span className="category-chip-icon">{cat.icon}</span>
            <span>{cat.name}</span>
            {count !== undefined && (
              <span className="category-chip-count">{count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
