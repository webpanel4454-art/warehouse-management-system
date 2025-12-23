import React, { useState, useEffect } from 'react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isMobileMenuOpen?: boolean;
  onMobileMenuToggle?: () => void;
}

const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
  isMobileMenuOpen = false,
  onMobileMenuToggle
}) => {

  const tabs = [
    { id: 'dashboard', label: 'Дашборд', icon: 'fas fa-tachometer-alt' },
    { id: 'employees', label: 'Сотрудники', icon: 'fas fa-users' },
    { id: 'clients', label: 'Клиенты', icon: 'fas fa-user-friends' },
    { id: 'suppliers', label: 'Поставщики', icon: 'fas fa-truck' },
    { id: 'goods', label: 'Товары', icon: 'fas fa-boxes' },
    { id: 'orders', label: 'Заказы', icon: 'fas fa-shopping-cart' },
    { id: 'locations', label: 'Ячейки', icon: 'fas fa-map-marker-alt' },
    { id: 'operations', label: 'Операции', icon: 'fas fa-exchange-alt' },
    { id: 'reports', label: 'Отчеты', icon: 'fas fa-chart-bar' },
  ];

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
  };

  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMobileMenuOpen && onMobileMenuToggle) {
        onMobileMenuToggle();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen, onMobileMenuToggle]);

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={onMobileMenuToggle}
      ></div>

      <nav>
        {/* Desktop Navigation */}
        <ul className="nav-tabs">
          {tabs.map(tab => (
            <li key={tab.id}>
              <a
                href={`#${tab.id}`}
                className={activeTab === tab.id ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleTabClick(tab.id);
                }}
              >
                <i className={tab.icon}></i> {tab.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Navigation */}
        <ul className={`nav-tabs mobile ${isMobileMenuOpen ? 'active' : ''}`}>
          {tabs.map(tab => (
            <li key={tab.id}>
              <a
                href={`#${tab.id}`}
                className={activeTab === tab.id ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleTabClick(tab.id);
                }}
              >
                <i className={tab.icon}></i> {tab.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Navigation;