import { FEATURES } from '../config/features';
import { useViewNavigate } from '../hooks/useViewNavigate';
import { appUrl, assetUrl } from '../utils/urls';

const ALL_FOOTER_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/story', label: 'Our Story' },
  { path: '/team', label: 'Team', enabled: FEATURES.teamPage },
  { path: '/pricing', label: 'Pricing' },
  { path: '/launch', label: 'Launch' },
];

const FOOTER_LINKS = ALL_FOOTER_LINKS.filter((item) => item.enabled !== false);

const SOCIAL_PLACEHOLDERS = [
  { name: 'Email', handle: 'business.rexuu@gmail.com', href: 'mailto:business.rexuu@gmail.com' },
  { name: 'X (Twitter)', handle: '@rexai — Coming Soon', href: null },
  { name: 'GitHub', handle: 'github.com/rex-ai — Coming Soon', href: null },
] as const;

export function Footer() {
  const navigate = useViewNavigate();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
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
            <p className="footer-brand-desc">
              Building your personal AI assistant. Inspired by imagination, powered by innovation.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="footer-col-title">Navigation</h2>
            <ul className="footer-links">
              {FOOTER_LINKS.map((item) => (
                <li key={item.path}>
                  <a
                    href={appUrl(item.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="footer-col-title">Contact &amp; Channels</h2>
            <ul className="footer-links">
              {SOCIAL_PLACEHOLDERS.map((social) => (
                <li key={social.name}>
                  {social.href ? (
                    <a href={social.href}>{social.handle}</a>
                  ) : (
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                      {social.name}:{' '}
                      <span style={{ color: 'var(--text-muted)' }}>{social.handle}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Copyright &copy; 2028 rex.ai.</span>
          <span className="footer-motto">Built from a dream. Designed for the future.</span>
        </div>
      </div>
    </footer>
  );
}
