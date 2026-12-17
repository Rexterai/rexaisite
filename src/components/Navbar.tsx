import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { FEATURES } from '../config/features';
import { useViewNavigate } from '../hooks/useViewNavigate';
import { appUrl, assetUrl } from '../utils/urls';

const ALL_NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/story', label: 'Our Story' },
  { path: '/team', label: 'Team', enabled: FEATURES.teamPage },
  { path: '/pricing', label: 'Pricing' },
  { path: '/launch', label: 'Launch' },
];

const NAV_ITEMS = ALL_NAV_ITEMS.filter((item) => item.enabled !== false);

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useViewNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href={appUrl('/')}
          className="nav-logo"
          aria-label="rex.ai Home"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
        >
          <img src={assetUrl('assets/rex-logo.jpg')} alt="rex.ai logo" width={40} height={40} />
          <span className="nav-logo-text">
            rex<span>.</span>ai
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="primary-nav-list"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>

          <ul id="primary-nav-list" className={`nav-list${menuOpen ? ' is-open' : ''}`}>
            {NAV_ITEMS.map((item) => {
              const isCurrent = pathname === item.path;
              return (
                <li key={item.path}>
                  <a
                    href={appUrl(item.path)}
                    className="nav-link"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setMenuOpen(false);
                      navigate(item.path);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
