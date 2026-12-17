import { lazy, Suspense } from 'react';
import { ArrowDown, ArrowRight, Cpu, Mic, Play, Sparkles } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReveal } from '../hooks/useRevealObserver';
import { useViewNavigate } from '../hooks/useViewNavigate';
import { appUrl, assetUrl } from '../utils/urls';

const ThreeHeroCore = lazy(() =>
  import('../components/ThreeHeroCore').then((m) => ({ default: m.ThreeHeroCore })),
);

interface HomePageProps {
  onReplayIntro: () => void;
}

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Personal Intelligence',
    description:
      'Designed around your context, habits, and goals — an assistant that truly understands you rather than offering generic replies.',
  },
  {
    icon: Mic,
    title: 'Voice & Chat Unified',
    description:
      'Fluid transitions between natural voice commands, structured chat, and real-time streaming templates.',
  },
  {
    icon: Cpu,
    title: 'Built for Real-World Action',
    description:
      'Engineered to move beyond passive text — helping you orchestrate workflows, tools, and connected environments.',
  },
] as const;

export function HomePage({ onReplayIntro }: HomePageProps) {
  usePageMeta(
    'rex.ai — The Future of AI Starts Here',
    'Building your personal AI assistant. Inspired by imagination, powered by innovation. Official launch January 1, 2028.',
  );

  const navigate = useViewNavigate();
  const exploreReveal = useReveal<HTMLDivElement>();
  const ctaReveal = useReveal<HTMLDivElement>();

  const scrollToExplore = () => {
    const el = document.getElementById('explore');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section className="hero-section" aria-labelledby="page-heading">
        <Suspense fallback={<div className="hero-canvas-wrap" aria-hidden="true" />}>
          <ThreeHeroCore />
        </Suspense>
        <div className="hero-vignette" aria-hidden="true" />

        <div className="container hero-content">
          <div className="hero-logo-wrap">
            <img
              src={assetUrl('assets/rex-logo.jpg')}
              alt="rex.ai official logo"
              className="hero-logo-img"
              width={132}
              height={132}
            />
          </div>

          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Launching January 1, 2028
          </span>

          <h1 id="page-heading" tabIndex={-1} className="hero-title">
            The Future of AI <span className="hero-title-accent">Starts Here.</span>
          </h1>

          <p className="hero-subtitle">
            Building your personal AI assistant. Inspired by imagination, powered by innovation.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={scrollToExplore}>
              <span>Explore rex.ai</span>
              <ArrowDown size={18} aria-hidden="true" />
            </button>

            <a
              href={appUrl('/story')}
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                navigate('/story');
              }}
            >
              <span>Our Story</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-meta-bar">
            <button type="button" className="hero-replay-btn" onClick={onReplayIntro}>
              <Play size={14} aria-hidden="true" />
              <span>Replay Intro Video</span>
            </button>
          </div>
        </div>
      </section>

      <section id="explore" className="explore-section" aria-labelledby="explore-heading">
        <div className="container">
          <div
            ref={exploreReveal.ref}
            data-revealed={exploreReveal.revealed}
            className="reveal-item explore-header"
          >
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Vision &amp; Architecture
            </span>
            <h2 id="explore-heading">Intelligence that feels personal, calm, and effortless.</h2>
            <p>
              rex.ai is being crafted from the ground up to bridge human imagination with intelligent
              execution — minimal on the surface, extraordinary underneath.
            </p>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <SpotlightCard key={pillar.title} as="article" className="pillar-card">
                  <div className="pillar-icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </SpotlightCard>
              );
            })}
          </div>

          <div
            ref={ctaReveal.ref}
            data-revealed={ctaReveal.revealed}
            className="reveal-item home-cta-strip"
          >
            <div>
              <h3>Follow the road to January 1, 2028</h3>
              <p>Preview upcoming membership tiers or watch the live launch countdown.</p>
            </div>
            <div className="hero-actions">
              <a
                href={appUrl('/pricing')}
                className="btn btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/pricing');
                }}
              >
                View Pricing
              </a>
              <a
                href={appUrl('/launch')}
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/launch');
                }}
              >
                <span>Launch Countdown</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
