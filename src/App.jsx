import { useState, useMemo, useCallback, useEffect } from 'react';
import './index.css';
import { Header } from './components/Header';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductGrid } from './components/ProductGrid';
import { products, getProductsByCategory, searchProducts } from './data/products';
import { generatePriceData, countPromotions } from './data/mockPrices';
import { storageService } from './services/storageService';
import {
  registerServiceWorker,
  requestNotificationPermission,
  getNotificationPermission,
  startPromoNotifications,
  isNotificationSupported,
} from './services/notificationService';

function App() {
  // State
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState(() => storageService.getViewMode());
  const [favorites, setFavorites] = useState(() => storageService.getFavorites());
  const [onlyPromos, setOnlyPromos] = useState(false);
  const [cepData, setCepData] = useState(null);
  const [notifPermission, setNotifPermission] = useState('default');
  const [showNotifBanner, setShowNotifBanner] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Generate price data once on mount
  const priceData = useMemo(() => generatePriceData(), []);

  // Search date
  const searchDate = useMemo(() => {
    return new Date().toLocaleDateString('pt-BR');
  }, []);

  // Register Service Worker + Notifications on mount
  useEffect(() => {
    // Register SW for offline support
    registerServiceWorker();

    // Check notification permission
    if (isNotificationSupported()) {
      const permission = getNotificationPermission();
      setNotifPermission(permission);
      if (permission === 'default') {
        // Show banner after 3 seconds
        const timer = setTimeout(() => setShowNotifBanner(true), 3000);
        return () => clearTimeout(timer);
      }
      if (permission === 'granted') {
        // Start promo notifications
        const notifService = startPromoNotifications(priceData, 30);
        return () => notifService?.stop();
      }
    }
  }, [priceData]);

  // Online/Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Handle notification permission request
  const handleEnableNotifications = useCallback(async () => {
    const permission = await requestNotificationPermission();
    setNotifPermission(permission);
    setShowNotifBanner(false);
    if (permission === 'granted') {
      startPromoNotifications(priceData, 30);
    }
  }, [priceData]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    let result;

    if (searchQuery) {
      result = searchProducts(searchQuery);
    } else {
      result = getProductsByCategory(activeCategory);
    }

    if (onlyPromos) {
      result = result.filter((product) => {
        const productPrices = priceData[product.id];
        if (!productPrices) return false;
        return Object.values(productPrices.prices).some((p) => p.isPromo);
      });
    }

    return result;
  }, [activeCategory, searchQuery, onlyPromos, priceData]);

  // Stats
  const totalPromos = useMemo(() => countPromotions(priceData), [priceData]);

  // Handlers
  const handleCepValidated = useCallback((data) => {
    setCepData(data);
    storageService.saveCep(data.cep);
  }, []);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    if (query) {
      setActiveCategory('all');
    }
  }, []);

  const handleCategoryChange = useCallback((categoryId) => {
    setActiveCategory(categoryId);
    setSearchQuery('');
  }, []);

  const handleViewModeChange = useCallback((mode) => {
    setViewMode(mode);
    storageService.saveViewMode(mode);
  }, []);

  const handleToggleFavorite = useCallback((productId) => {
    setFavorites((prev) => {
      const updated = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      storageService.saveFavorites(updated);
      return updated;
    });
  }, []);

  const handleTogglePromos = useCallback(() => {
    setOnlyPromos((prev) => !prev);
  }, []);

  return (
    <div className="app">
      {/* Offline Banner */}
      {isOffline && (
        <div className="offline-banner" id="offline-banner">
          <span>📡</span>
          <span>Você está offline — exibindo dados em cache</span>
        </div>
      )}

      {/* Notification Permission Banner */}
      {showNotifBanner && notifPermission === 'default' && (
        <div className="notif-banner" id="notif-banner">
          <div className="notif-banner-content">
            <span className="notif-banner-icon">🔔</span>
            <div className="notif-banner-text">
              <strong>Ative as notificações</strong>
              <span>Receba alertas de promoções imperdíveis!</span>
            </div>
          </div>
          <div className="notif-banner-actions">
            <button
              className="notif-banner-btn notif-banner-btn-primary"
              onClick={handleEnableNotifications}
              id="enable-notifications-btn"
            >
              Ativar
            </button>
            <button
              className="notif-banner-btn notif-banner-btn-secondary"
              onClick={() => setShowNotifBanner(false)}
            >
              Depois
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <Header
        onCepValidated={handleCepValidated}
        onSearch={handleSearch}
        searchDate={searchDate}
      />

      {/* Category Filter */}
      <CategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-value">{products.length}</div>
          <div className="stat-label">Produtos</div>
        </div>
        <div className="stat-card">
          <div className="stat-value promo">{totalPromos}</div>
          <div className="stat-label">Promoções</div>
        </div>
        <div className="stat-card">
          <div className="stat-value success">5</div>
          <div className="stat-label">Mercados</div>
        </div>
      </div>

      {/* Promo Filter Toggle */}
      <div
        className={`filter-only-promos ${onlyPromos ? 'active' : ''}`}
        onClick={handleTogglePromos}
        role="switch"
        aria-checked={onlyPromos}
        id="promo-filter-toggle"
      >
        <div className="filter-toggle" />
        <span className="filter-label">
          🏷️ Mostrar apenas produtos em promoção
        </span>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-info">
          <span className="toolbar-count">
            <strong>{filteredProducts.length}</strong> produto
            {filteredProducts.length !== 1 ? 's' : ''}
          </span>
          {onlyPromos && (
            <span className="promo-badge-count">🏷️ SÓ PROMOS</span>
          )}
        </div>

        <div className="view-toggle">
          <button
            className={`view-toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => handleViewModeChange('cards')}
            aria-label="Vista em cards"
            id="view-cards-btn"
          >
            ▦
          </button>
          <button
            className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => handleViewModeChange('table')}
            aria-label="Vista em tabela"
            id="view-table-btn"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Product Grid / Table */}
      <ProductGrid
        products={filteredProducts}
        priceData={priceData}
        viewMode={viewMode}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Footer */}
      <footer className="footer">
        <div className="footer-text">
          🛒 PromoTracker © {new Date().getFullYear()} — Compare preços e economize!
        </div>
        <div className="footer-disclaimer">
          ⚠️ Preços simulados para demonstração. Consulte o supermercado para valores atualizados.
        </div>
        {notifPermission === 'granted' && (
          <div className="footer-disclaimer" style={{ color: 'var(--accent-success)', marginTop: '4px' }}>
            🔔 Notificações ativadas — você receberá alertas de promoções
          </div>
        )}
      </footer>
    </div>
  );
}

export default App;
