import { useCallback } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';

export function useViewNavigate() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (to: string) => {
      if (to === pathname) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const update = () => {
        flushSync(() => {
          navigate(to);
        });
        window.scrollTo(0, 0);
      };

      const focusHeading = () => {
        requestAnimationFrame(() => {
          const heading = document.getElementById('page-heading');
          if (heading) {
            heading.focus({ preventScroll: true });
          }
        });
      };

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (prefersReduced || !docWithTransition.startViewTransition) {
        update();
        focusHeading();
        return;
      }

      const transition = docWithTransition.startViewTransition(() => {
        update();
      });
      transition.finished.finally(focusHeading);
    },
    [navigate, pathname],
  );
}
