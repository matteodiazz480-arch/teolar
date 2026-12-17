import { useEffect, useState } from 'react';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        zIndex: 150,
        pointerEvents: 'none',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
      }}
    >
      <div
        style={{
          height: '100%',
          width: '100%',
          backgroundColor: 'var(--accent-terracotta)',
          transform: `scaleX(${progress})`,
          transformOrigin: 'left center',
          transition: 'transform 0.08s linear',
        }}
      />
    </div>
  );
}
