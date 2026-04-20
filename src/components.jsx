import { useEffect, useRef, useState } from 'react';

// Respect prefers-reduced-motion
export function usePrefersReducedMotion() {
  const [prefers, setPrefers] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setPrefers(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return prefers;
}

// Typewriter: types out a string, calls onDone when finished
export function Typewriter({ text, speed = 40, onDone, startDelay = 0 }) {
  const [idx, setIdx] = useState(0);
  const [started, setStarted] = useState(startDelay === 0);

  useEffect(() => {
    setIdx(0);
    if (startDelay > 0) {
      setStarted(false);
      const t = setTimeout(() => setStarted(true), startDelay);
      return () => clearTimeout(t);
    }
    setStarted(true);
  }, [text, startDelay]);

  useEffect(() => {
    if (!started) return;
    if (idx >= text.length) {
      onDone && onDone();
      return;
    }
    const t = setTimeout(() => setIdx((i) => i + 1), speed);
    return () => clearTimeout(t);
  }, [idx, started, text, speed, onDone]);

  return <span>{text.slice(0, idx)}</span>;
}

// Streaming text (multiline) — fades in word by word to simulate LLM output
export function Streamer({ text, wordDelay = 25, startDelay = 0, onDone, className = '' }) {
  const words = text.split(/(\s+)/);
  const [n, setN] = useState(0);
  const [started, setStarted] = useState(startDelay === 0);

  useEffect(() => {
    if (startDelay > 0) {
      setStarted(false);
      const t = setTimeout(() => setStarted(true), startDelay);
      return () => clearTimeout(t);
    }
    setStarted(true);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;
    if (n >= words.length) {
      onDone && onDone();
      return;
    }
    const t = setTimeout(() => setN((v) => v + 1), wordDelay);
    return () => clearTimeout(t);
  }, [n, started, words.length, wordDelay, onDone]);

  return (
    <span className={className}>
      {words.slice(0, n).join('')}
      {n < words.length && started && <span className="cursor inline"></span>}
    </span>
  );
}

// Prompt line: user@host:path $
export function Prompt({ user = 'isaias', host = 'portfolio', path = '~', showCursor = false }) {
  return (
    <span className="prompt">
      <span className="user">{user}</span>
      <span className="at">@</span>
      <span className="host">{host}</span>
      <span className="at">:</span>
      <span className="path">{path}</span>
      <span className="sym">$</span>
      {showCursor && <span className="cursor inline"></span>}
    </span>
  );
}

// Section header with prompt + command
export function SectionHead({ id, cmd, flags = '', comment }) {
  return (
    <div className="sec-head">
      <Prompt path={`~/${id}`} />
      <span className="cmd">&nbsp;{cmd}</span>
      {flags && <span className="flag">&nbsp;{flags}</span>}
      {comment && <span className="comment"># {comment}</span>}
    </div>
  );
}

// Titlebar (macOS-ish window chrome)
export function Titlebar({ title, children }) {
  return (
    <div className="titlebar">
      <div className="tb-dots">
        <span className="tb-dot red"></span>
        <span className="tb-dot yellow"></span>
        <span className="tb-dot green"></span>
      </div>
      <div className="tb-title">
        — <span className="accent">{title}</span> —
      </div>
      <div className="tb-actions">{children}</div>
    </div>
  );
}

// Nav
export function Nav({ items, active, onChange }) {
  return (
    <nav className="nav">
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className={`nav-link ${active === it.id ? 'active' : ''}`}
          onClick={() => onChange && onChange(it.id)}
        >
          <span className="hash">./</span>
          {it.label}
        </a>
      ))}
    </nav>
  );
}

// Status bar (bottom)
export function StatusBar({ meta, lang, theme }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const fmt = time.toLocaleTimeString('en-GB', { hour12: false });
  return (
    <div className="statusbar">
      <div className="sb-item">
        <span className="led"></span>
        {meta.statusLabel}
      </div>
      <div className="sb-item">~/isaias-lopez-tzec</div>
      <div className="sb-spacer"></div>
      <div className="sb-item">{lang.toUpperCase()}</div>
      <div className="sb-item">{theme}</div>
      <div className="sb-item">{meta.timezone}</div>
      <div className="sb-item">{fmt}</div>
    </div>
  );
}

// AnimatedSection — types `cmd` when scrolled into view, then reveals children
// like terminal command + response output.
export function AnimatedSection({ id, cmd, comment, flags = '', className = '', children }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState(reducedMotion ? 2 : 0);

  useEffect(() => {
    if (reducedMotion) {
      setPhase(2);
      return;
    }
    if (phase !== 0) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase(1);
            obs.disconnect();
            break;
          }
        }
      },
      { rootMargin: '0px 0px -25% 0px', threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [phase, reducedMotion]);

  return (
    <section id={id} className={className} ref={ref}>
      <div className="sec-head">
        <Prompt path={`~/${id}`} />
        <span className="cmd">&nbsp;</span>
        {phase === 0 && (
          <span aria-hidden="true" style={{ visibility: 'hidden' }}>
            {cmd}
          </span>
        )}
        {phase === 1 && (
          <>
            <Typewriter
              text={cmd}
              speed={45}
              onDone={() => setTimeout(() => setPhase(2), 180)}
            />
            <span className="cursor inline"></span>
          </>
        )}
        {phase >= 2 && <span className="cmd">{cmd}</span>}
        {flags && <span className="flag">&nbsp;{flags}</span>}
        {comment && phase >= 2 && <span className="comment fade-in"># {comment}</span>}
      </div>
      <div
        className={phase >= 2 ? 'fade-in' : ''}
        style={phase < 2 ? { opacity: 0, pointerEvents: 'none' } : {}}
        aria-hidden={phase < 2}
      >
        {children}
      </div>
    </section>
  );
}

// Tweaks panel
export function TweaksPanel({ tweaks, setTweaks, t, onClose }) {
  const opts = [
    {
      key: 'theme',
      label: t.ui.theme,
      values: [
        ['dark', t.ui.dark],
        ['light', t.ui.light],
      ],
    },
    {
      key: 'lang',
      label: t.ui.lang,
      values: [
        ['es', 'ES'],
        ['en', 'EN'],
      ],
    },
    {
      key: 'density',
      label: t.ui.density,
      values: [
        ['comfortable', t.ui.comfortable],
        ['compact', t.ui.compact],
      ],
    },
  ];
  return (
    <div className="tweaks-panel">
      <div className="tweaks-head">
        <span>// {t.ui.tweaks}</span>
        <button className="tweaks-close" onClick={onClose} aria-label="Close tweaks">
          ×
        </button>
      </div>
      {opts.map((o) => (
        <div className="tweak-row" key={o.key}>
          <span className="tweak-label">{o.label}</span>
          <div className="tweak-options">
            {o.values.map(([val, label]) => (
              <button
                key={val}
                className={`tweak-opt ${tweaks[o.key] === val ? 'active' : ''}`}
                onClick={() => setTweaks({ ...tweaks, [o.key]: val })}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
