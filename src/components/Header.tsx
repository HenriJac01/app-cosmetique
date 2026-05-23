import { useState } from 'react';
// Importation des icônes FontAwesome depuis react-icons
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMenuClose = () => setMobileMenuOpen(false);

  // Style universel pour éviter la déformation des icônes SVG
  const iconStyle = {
    width: '20px',
    height: '20px',
    flexShrink: 0
  };

  return (
    <header className="header shell">
      <div className="brand">Eclat Botanique</div>
      <nav className={`nav-links ${mobileMenuOpen ? 'nav-open' : ''}`}>
        <a href="#hero" onClick={handleMenuClose}>
          Accueil
        </a>
        <a href="#products" onClick={handleMenuClose}>
          Produits
        </a>
        <a href="#footer" onClick={handleMenuClose}>
          Contact
        </a>
      </nav>
      <div className="header-actions">
        <button
          className="button button-icon"
          onClick={onToggleTheme}
          aria-label="Changer le thème"
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {/* Remplacement des emojis par FaSun et FaMoon */}
          {theme === 'dark' ? (
            <FaSun style={iconStyle} />
          ) : (
            <FaMoon style={iconStyle} />
          )}
        </button>
        <a className="button button-primary" href="#products">
          Découvrir
        </a>
        <button
          className={`button button-burger ${mobileMenuOpen ? 'burger-open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
          title="Menu de navigation"
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {/* Remplacement du caractère ☰ par le burger ou la croix */}
          {mobileMenuOpen ? (
            <FaTimes style={iconStyle} />
          ) : (
            <FaBars style={iconStyle} />
          )}
        </button>
      </div>
      {mobileMenuOpen && <div className="nav-overlay" onClick={handleMenuClose}></div>}
    </header>
  );
}
