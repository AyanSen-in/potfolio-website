import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navigationItems } from '../data/navigation';
import { profileData } from '../data/profile';
import type { ThemeMode } from '../types/portfolio';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
}

export function Header({ theme, onToggleTheme, activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          <a href="#top" className="brand-mark" aria-label={`${profileData.name} — Home`}>
            <span className="brand-monogram" aria-hidden="true">
              {profileData.monogram}
            </span>
            <span>{profileData.wordmark}</span>
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? (
                <X size={16} aria-hidden="true" />
              ) : (
                <Menu size={16} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="mobile-drawer">
          <div className="container">
            <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
              {navigationItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={`mobile-nav-link${
                    activeSection === item.id ? ' is-active' : ''
                  }`}
                  onClick={handleLinkClick}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
