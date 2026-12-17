import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FEATURES } from '../config/features';
import { STORY_SCENES, type StoryScene } from '../data/story';
import { usePageMeta } from '../hooks/usePageMeta';
import { useViewNavigate } from '../hooks/useViewNavigate';
import { appUrl } from '../utils/urls';

function SceneHudVisual({ scene }: { scene: StoryScene }) {
  return (
    <div className="scene-visual" aria-hidden="true">
      <div className="scene-visual-grid" />
      <svg className="scene-hud-svg" viewBox="0 0 240 240" fill="none">
        <circle
          cx="120"
          cy="120"
          r="94"
          stroke="rgba(181, 255, 54, 0.24)"
          strokeWidth="1"
          strokeDasharray="6 6"
          className="hud-spin-slow"
        />
        <circle
          cx="120"
          cy="120"
          r="68"
          stroke="rgba(255, 255, 255, 0.18)"
          strokeWidth="1"
          strokeDasharray="18 8"
          className="hud-spin-reverse"
        />

        {scene.visualType === 'spark' && (
          <g className="hud-pulse">
            <circle cx="120" cy="120" r="24" stroke="#B5FF36" strokeWidth="2" />
            <circle cx="120" cy="120" r="7" fill="#B5FF36" />
          </g>
        )}

        {scene.visualType === 'rexai' && (
          <g>
            <ellipse
              cx="120"
              cy="120"
              rx="82"
              ry="32"
              transform="rotate(-24 120 120)"
              stroke="#B5FF36"
              strokeWidth="1.5"
            />
            <ellipse
              cx="120"
              cy="120"
              rx="82"
              ry="32"
              transform="rotate(24 120 120)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1"
            />
            <circle cx="120" cy="120" r="10" fill="#B5FF36" />
          </g>
        )}

        {scene.visualType === 'neural' && (
          <g>
            <polygon
              points="120,44 186,82 186,158 120,196 54,158 54,82"
              stroke="rgba(181,255,54,0.55)"
              strokeWidth="1.5"
            />
            <line x1="120" y1="44" x2="120" y2="196" stroke="rgba(255,255,255,0.22)" />
            <line x1="54" y1="82" x2="186" y2="158" stroke="rgba(255,255,255,0.22)" />
            <line x1="186" y1="82" x2="54" y2="158" stroke="rgba(255,255,255,0.22)" />
            <circle cx="120" cy="120" r="12" fill="#B5FF36" className="hud-pulse" />
          </g>
        )}

        {scene.visualType === 'core' && (
          <g>
            <circle cx="120" cy="120" r="46" stroke="#B5FF36" strokeWidth="2" />
            <circle cx="120" cy="120" r="30" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
            <rect
              x="108"
              y="108"
              width="24"
              height="24"
              rx="6"
              fill="#B5FF36"
              className="hud-pulse"
            />
          </g>
        )}

        {scene.visualType === 'genesis' && (
          <g>
            <path
              d="M78 164 V76 H128 C148 76 160 88 160 104 C160 118 150 128 134 131 L162 164"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="176" cy="64" r="11" fill="#B5FF36" className="hud-pulse" />
          </g>
        )}

        {scene.visualType === 'horizon' && (
          <g>
            <line x1="36" y1="146" x2="204" y2="146" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
            <path
              d="M60 146 A60 60 0 0 1 180 146"
              stroke="#B5FF36"
              strokeWidth="2.5"
              fill="rgba(181,255,54,0.08)"
            />
            <circle cx="120" cy="146" r="8" fill="#B5FF36" />
          </g>
        )}
      </svg>

      <div className="scene-visual-label">
        <span>SCENE {scene.number}</span>
        <span>{scene.visualLabel}</span>
      </div>
    </div>
  );
}

export function StoryPage() {
  usePageMeta(
    'Our Story — rex.ai',
    'It Started With a Dream. Discover the personal origin story behind rex.ai.',
  );

  const navigate = useViewNavigate();
  const [activeId, setActiveId] = useState(STORY_SCENES[0].id);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = STORY_SCENES.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const jumpToScene = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="container story-timeline-wrap">
      <header className="page-header">
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Origin Timeline
        </span>
        <h1 id="page-heading" tabIndex={-1} className="page-title">
          It Started With a Dream.
        </h1>
        <p className="page-subtitle">
          Six chapters tracing how a childhood spark evolved into the mission behind rex.ai.
        </p>
      </header>

      <div className="story-progress-nav">
        <div className="story-progress-pills" role="navigation" aria-label="Story chapters">
          {STORY_SCENES.map((scene) => (
            <button
              key={scene.id}
              type="button"
              className={`story-pill-btn${activeId === scene.id ? ' is-active' : ''}`}
              onClick={() => jumpToScene(scene.id)}
            >
              {scene.number}
            </button>
          ))}
        </div>
      </div>

      <div className="story-scenes">
        {STORY_SCENES.map((scene) => (
          <article
            key={scene.id}
            id={scene.id}
            className={`story-scene${activeId === scene.id ? ' is-active' : ''}`}
          >
            <div>
              <div className="story-scene-meta">
                <span className="story-scene-num">Scene {scene.number}</span>
                <span className="story-scene-phase">{scene.phase}</span>
              </div>
              <h2 className="story-scene-heading">{scene.heading}</h2>
              <p className="story-scene-quote">{scene.narrative}</p>
            </div>

            <SceneHudVisual scene={scene} />
          </article>
        ))}
      </div>

      <div className="home-cta-strip">
        <div>
          <h3>Turning a childhood dream into reality.</h3>
          <p>See the roadmap toward our official launch on January 1, 2028.</p>
        </div>
        <div className="hero-actions">
          {FEATURES.teamPage ? (
            <a
              href={appUrl('/team')}
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                navigate('/team');
              }}
            >
              Meet the Team
            </a>
          ) : (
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
          )}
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
  );
}
