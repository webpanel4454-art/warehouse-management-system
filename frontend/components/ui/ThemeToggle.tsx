import React, { useState } from 'react';
import { useTheme } from './ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [animating, setAnimating] = useState(false);

  const handleToggle = () => {
    setAnimating(true);
    toggleTheme();
    setTimeout(() => setAnimating(false), 500);
  };

  return (
    <button
      onClick={handleToggle}
      className="theme-toggle-btn"
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      <i className={`fas ${theme === 'light' ? 'fa-moon' : 'fa-sun'} ${animating ? 'animating' : ''}`}></i>
    </button>
  );
};

export default ThemeToggle;