import { useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';
import { PRICING_COMPARISON, PRICING_TIERS, type PricingTier } from '../data/pricing';
import { usePageMeta } from '../hooks/usePageMeta';
import { useViewNavigate } from '../hooks/useViewNavigate';

export function PricingPage() {
  usePageMeta(
    'Pricing — rex.ai',
    'Choose Your Power. Explore BASIC, PRO, and ULTRA plans for rex.ai.',
  );

  const navigate = useViewNavigate();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);

  const openComingSoon = (tier: PricingTier) => {
    setSelectedTier(tier);
    dialogRef.current?.showModal();
  };

  return (
    <div className="container pricing-section">
      <header className="page-header">
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Membership Tiers
        </span>
        <h1 id="page-heading" tabIndex={-1} className="page-title">
          Choose Your Power.
        </h1>
        <p className="page-subtitle">
          Transparent tiers built for voice, chat, and custom streaming workflows. Billing activates
          upon launch.
        </p>
      </header>

      <div className="pricing-grid">
        {PRICING_TIERS.map((tier) => (
          <SpotlightCard
            key={tier.id}
            as="article"
            className={`pricing-card pricing-card--${tier.id}`}
          >
            <div className="pricing-top">
              <h2 className="pricing-name">{tier.name}</h2>
              {tier.badge && <span className="pricing-badge">{tier.badge}</span>}
            </div>

            <div className="pricing-price-row">
              <span className="pricing-price">{tier.price}</span>
              <span className="pricing-cadence">{tier.cadence}</span>
            </div>

            <p className="pricing-tagline">{tier.tagline}</p>

            <ul className="pricing-features">
              {tier.features.map((feat) => (
                <li key={feat}>
                  <Check size={18} className="pricing-check" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`btn ${tier.id === 'basic' ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => openComingSoon(tier)}
            >
              {tier.ctaLabel}
            </button>
          </SpotlightCard>
        ))}
      </div>

      <section className="comparison-wrap" aria-labelledby="comparison-heading">
        <h2 id="comparison-heading" className="comparison-title">
          Plan Comparison
        </h2>

        <div className="table-scroll">
          <table className="comparison-table">
            <caption>Side-by-side comparison of BASIC, PRO, and ULTRA features.</caption>
            <thead>
              <tr>
                <th scope="col">Capability</th>
                <th scope="col">BASIC ($29)</th>
                <th scope="col" className="col-pro">
                  PRO ($39)
                </th>
                <th scope="col">ULTRA ($59)</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_COMPARISON.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  <td>{row.basic}</td>
                  <td>{row.pro}</td>
                  <td>{row.ultra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <dialog ref={dialogRef} className="rex-dialog" aria-labelledby="pricing-dialog-title">
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Pre-Launch Notice
        </span>
        <h1 id="pricing-dialog-title">
          {selectedTier ? `${selectedTier.name} (${selectedTier.price}) — Coming Soon` : 'Coming Soon'}
        </h1>
        <p>
          Payments are not enabled yet. rex.ai officially launches on{' '}
          <strong>January 1, 2028</strong>. Visit the Launch page to follow the live countdown.
        </p>
        <div className="rex-dialog-actions">
          <form method="dialog">
            <button type="submit" className="btn btn-secondary btn-sm" autoFocus>
              Close
            </button>
          </form>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              dialogRef.current?.close();
              navigate('/launch');
            }}
          >
            <span>Go to Launch</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </div>
  );
}
