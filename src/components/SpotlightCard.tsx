import { useEffect, useRef, type ReactNode } from 'react';

interface SpotlightCardProps {
  className?: string;
  children: ReactNode;
  as?: 'div' | 'article' | 'section';
}

export function SpotlightCard({
  className = '',
  children,
  as: Tag = 'div',
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rect = el.getBoundingClientRect();
    const resizeObserver = new ResizeObserver(() => {
      rect = el.getBoundingClientRect();
    });
    resizeObserver.observe(el);

    const onPointerMove = (e: PointerEvent) => {
      if (rect.width === 0 || rect.height === 0) return;
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mouse-x', `${x}%`);
      el.style.setProperty('--mouse-y', `${y}%`);
    };

    el.addEventListener('pointermove', onPointerMove);
    return () => {
      resizeObserver.disconnect();
      el.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLDivElement>}
      className={`spotlight-surface ${className}`.trim()}
    >
      <span className="spotlight-glow" aria-hidden="true" />
      {children}
    </Tag>
  );
}
