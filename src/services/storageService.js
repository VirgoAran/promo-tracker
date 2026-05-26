// Serviço de persistência local usando localStorage
const KEYS = {
  CEP: 'promo_tracker_cep',
  FAVORITES: 'promo_tracker_favorites',
  VIEW_MODE: 'promo_tracker_view_mode',
  LAST_SEARCH: 'promo_tracker_last_search',
};

export const storageService = {
  // CEP
  saveCep(cep) {
    localStorage.setItem(KEYS.CEP, cep);
  },
  getCep() {
    return localStorage.getItem(KEYS.CEP) || '';
  },

  // Favorites
  saveFavorites(favorites) {
    localStorage.setItem(KEYS.FAVORITES, JSON.stringify(favorites));
  },
  getFavorites() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.FAVORITES)) || [];
    } catch {
      return [];
    }
  },
  toggleFavorite(productId) {
    const favorites = this.getFavorites();
    const index = favorites.indexOf(productId);
    if (index > -1) {
      favorites.splice(index, 1);
    } else {
      favorites.push(productId);
    }
    this.saveFavorites(favorites);
    return favorites;
  },

  // View mode (cards or table)
  saveViewMode(mode) {
    localStorage.setItem(KEYS.VIEW_MODE, mode);
  },
  getViewMode() {
    return localStorage.getItem(KEYS.VIEW_MODE) || 'cards';
  },

  // Last search
  saveLastSearch(data) {
    localStorage.setItem(KEYS.LAST_SEARCH, JSON.stringify({
      ...data,
      timestamp: Date.now(),
    }));
  },
  getLastSearch() {
    try {
      return JSON.parse(localStorage.getItem(KEYS.LAST_SEARCH)) || null;
    } catch {
      return null;
    }
  },
};
