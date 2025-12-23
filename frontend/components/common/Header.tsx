import React from 'react';
import type { Stats } from '../../types';
import ThemeToggle from '../ui/ThemeToggle';
import { useTheme } from '../ui/ThemeContext';

interface HeaderProps {
  stats: Stats;
  onMobileMenuToggle?: () => void;
  isMobileMenuOpen?: boolean;
}

const Header: React.FC<HeaderProps> = ({ stats, onMobileMenuToggle, isMobileMenuOpen }) => {
  const { theme } = useTheme();
  const currentDate = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header>
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <i className="fas fa-warehouse" style={theme === 'dark' ? { filter: 'drop-shadow(0 0 8px rgba(96, 165, 250, 0.8))' } : {}}></i>
            <div>
              <h1>СкладУправ</h1>
              <span>Информационная система</span>
            </div>
          </div>
          <div className="header-right">
            <div className="stats">
              <div className="stat-item">
                <div className="stat-value" id="total-goods">{stats.totalGoods}</div>
                <div className="stat-label">Товары на складе</div>
              </div>
              <div className="stat-item">
                <div className="stat-value" id="total-locations">{stats.totalLocations}</div>
                <div className="stat-label">Доступных ячеек</div>
              </div>
              <div className="stat-item">
                <div className="stat-value" id="low-stock">{stats.lowStockCount}</div>
                <div className="stat-label">Критический запас</div>
              </div>
            </div>
            <ThemeToggle />
            {onMobileMenuToggle && (
              <button
                className="mobile-menu-toggle"
                onClick={onMobileMenuToggle}
                aria-label="Toggle navigation menu"
              >
                <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;