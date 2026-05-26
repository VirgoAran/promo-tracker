import { useState, useCallback } from 'react';
import { formatCep, isValidCepFormat, fetchCepData } from '../services/cepService';

export function CepInput({ onCepValidated }) {
  const [cep, setCep] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [location, setLocation] = useState(null);
  const [error, setError] = useState('');

  const handleChange = useCallback((e) => {
    const formatted = formatCep(e.target.value);
    setCep(formatted);
    setStatus('idle');
    setError('');
  }, []);

  const handleSearch = useCallback(async () => {
    if (!isValidCepFormat(cep)) {
      setStatus('error');
      setError('CEP inválido');
      return;
    }

    setStatus('loading');
    setError('');

    try {
      const data = await fetchCepData(cep);
      setLocation(data);
      setStatus('success');
      if (onCepValidated) {
        onCepValidated(data);
      }
    } catch (err) {
      setStatus('error');
      setError(err.message);
      setLocation(null);
    }
  }, [cep, onCepValidated]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }, [handleSearch]);

  return (
    <div>
      <div className="input-group">
        <span className="input-group-icon">📍</span>
        <input
          id="cep-input"
          type="text"
          className="input-field"
          placeholder="00000-000"
          value={cep}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            if (isValidCepFormat(cep) && status === 'idle') {
              handleSearch();
            }
          }}
          maxLength={9}
          inputMode="numeric"
          aria-label="CEP"
        />
        {status === 'loading' && (
          <span className="input-status loading">⏳</span>
        )}
        {status === 'success' && (
          <span className="input-status success">✅</span>
        )}
        {status === 'error' && (
          <span className="input-status error" title={error}>❌</span>
        )}
      </div>
      {location && status === 'success' && (
        <div className="header-location">
          <span className="header-location-icon">📍</span>
          {location.fullAddress}
        </div>
      )}
      {error && status === 'error' && (
        <div className="header-location" style={{ color: 'var(--accent-danger)' }}>
          <span className="header-location-icon">⚠️</span>
          {error}
        </div>
      )}
    </div>
  );
}
