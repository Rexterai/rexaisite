import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { IntroVideoOverlay } from './components/IntroVideoOverlay';
import { Layout } from './components/Layout';
import { LoadingScreen } from './components/LoadingScreen';
import { FEATURES } from './config/features';
import { HomePage } from './pages/HomePage';

const StoryPage = lazy(() => import('./pages/StoryPage').then((m) => ({ default: m.StoryPage })));
const TeamPage = lazy(() => import('./pages/TeamPage').then((m) => ({ default: m.TeamPage })));
const PricingPage = lazy(() => import('./pages/PricingPage').then((m) => ({ default: m.PricingPage })));
const LaunchPage = lazy(() => import('./pages/LaunchPage').then((m) => ({ default: m.LaunchPage })));

const INTRO_SEEN_KEY = 'rex_ai_intro_seen_v1';

function RestoreGithubPagesRoute() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const route = params.get('p');
    if (!route) return;
    params.delete('p');
    navigate(`/${route}${params.size ? `?${params}` : ''}`, { replace: true });
  }, [location.search, navigate]);

  return null;
}

export function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [loaderRemoved, setLoaderRemoved] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const exitDelay = prefersReduced ? 150 : 900;
    const removeDelay = prefersReduced ? 250 : 1350;

    const t1 = window.setTimeout(() => setLoaderDone(true), exitDelay);
    const t2 = window.setTimeout(() => setLoaderRemoved(true), removeDelay);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const handleEnterSite = () => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <RestoreGithubPagesRoute />
      {!loaderRemoved && <LoadingScreen isExiting={loaderDone} />}

      {loaderDone && showIntro && <IntroVideoOverlay onEnter={handleEnterSite} />}

      <Layout>
        <Suspense fallback={<div className="container page-header" aria-live="polite" />}>
          <Routes>
            <Route path="/" element={<HomePage onReplayIntro={handleReplayIntro} />} />
            <Route path="/story" element={<StoryPage />} />
            {FEATURES.teamPage && <Route path="/team" element={<TeamPage />} />}
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/launch" element={<LaunchPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
