import { useEffect, useMemo, useRef, useState } from 'react';

type BubbleTransitionProps = {
  /** Уникальный ключ перехода: при смене запускается новая анимация. */
  playKey: number;
  children: React.ReactNode;
};

/**
 * Полноэкранный переход «мыльной пеной»: при смене playKey снизу поднимается
 * волна, по экрану летят пузыри, затем всё растворяется, открывая новый экран.
 */
export default function BubbleTransition({ playKey, children }: BubbleTransitionProps) {
  const [playing, setPlaying] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setPlaying(true);
    const t = setTimeout(() => setPlaying(false), 950);
    return () => clearTimeout(t);
  }, [playKey]);

  const bubbles = useMemo(() => {
    const arr: { left: number; size: number; delay: number; dur: number; drift: number }[] = [];
    for (let i = 0; i < 18; i++) {
      arr.push({
        left: Math.random() * 100,
        size: 14 + Math.random() * 52,
        delay: Math.random() * 0.28,
        dur: 0.6 + Math.random() * 0.5,
        drift: -30 + Math.random() * 60,
      });
    }
    return arr;
    // Пузыри генерируются заново на каждый переход.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playKey]);

  return (
    <div className="bubble-wrap">
      <div key={playKey} className="bubble-stage">
        {children}
      </div>

      {playing && (
        <div className="bubble-overlay" aria-hidden="true">
          <div className="bubble-wave" />
          {bubbles.map((b, i) => (
            <span
              key={i}
              className="bubble"
              style={{
                left: `${b.left}%`,
                width: b.size,
                height: b.size,
                animationDelay: `${b.delay}s`,
                animationDuration: `${b.dur}s`,
                ['--drift' as string]: `${b.drift}px`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
