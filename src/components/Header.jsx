import { CepInput } from './CepInput';
import { SearchBar } from './SearchBar';

export function Header({ onCepValidated, onSearch, searchDate }) {
  return (
    <header className="header">
      <div className="header-top">
        <div className="header-logo">
          <span className="header-logo-icon">🛒</span>
          <span className="header-logo-text">PromoTracker</span>
        </div>
        <div className="header-date">
          <span>📅</span>
          <span>{searchDate}</span>
        </div>
      </div>

      <div className="header-inputs">
        <CepInput onCepValidated={onCepValidated} />
        <SearchBar onSearch={onSearch} />
      </div>
    </header>
  );
}
