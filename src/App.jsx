import { useEffect, useState } from 'react';
import { CONTENT } from './content.js';
import { Nav, StatusBar, Titlebar, TweaksPanel } from './components.jsx';
import {
  About,
  Contact,
  Education,
  Experience,
  Hero,
  Projects,
  Skills,
} from './sections.jsx';

const DEFAULT_TWEAKS = { theme: 'dark', lang: 'es', density: 'comfortable' };

function loadTweaks() {
  try {
    const saved = localStorage.getItem('ilt_tweaks');
    if (saved) return { ...DEFAULT_TWEAKS, ...JSON.parse(saved) };
  } catch {
    // ignore
  }
  return DEFAULT_TWEAKS;
}

export default function App() {
  const [tweaks, setTweaks] = useState(loadTweaks);
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [active, setActive] = useState('whoami');

  const t = CONTENT[tweaks.lang] || CONTENT.es;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tweaks.theme);
    document.documentElement.setAttribute('data-density', tweaks.density);
    document.documentElement.setAttribute('lang', tweaks.lang);
    try {
      localStorage.setItem('ilt_tweaks', JSON.stringify(tweaks));
    } catch {
      // ignore
    }
  }, [tweaks]);

  useEffect(() => {
    function kb(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTweaksOpen((v) => !v);
      }
      if (e.key === 'Escape') setTweaksOpen(false);
    }
    window.addEventListener('keydown', kb);
    return () => window.removeEventListener('keydown', kb);
  }, []);

  // Scroll spy for active nav link
  useEffect(() => {
    function onScroll() {
      const sections = t.nav.map((n) => n.id);
      let current = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top < 140) current = id;
      }
      setActive(current);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [t]);

  return (
    <div className="app">
      <div className="window">
        <Titlebar title={t.meta.title}>
          <button
            className={`chip ${tweaksOpen ? 'active' : ''}`}
            onClick={() => setTweaksOpen((v) => !v)}
            title="Cmd/Ctrl + K"
          >
            {t.ui.tweaks}
          </button>
          <button
            className="chip"
            onClick={() =>
              setTweaks({ ...tweaks, lang: tweaks.lang === 'es' ? 'en' : 'es' })
            }
            title="Toggle language"
          >
            {tweaks.lang === 'es' ? 'ES' : 'EN'} ⇄
          </button>
          <button
            className="chip"
            onClick={() =>
              setTweaks({
                ...tweaks,
                theme: tweaks.theme === 'dark' ? 'light' : 'dark',
              })
            }
            title="Toggle theme"
          >
            {tweaks.theme === 'dark' ? '◐' : '◑'}
          </button>
        </Titlebar>

        <Nav items={t.nav} active={active} onChange={setActive} />

        <main>
          <Hero t={t} key={tweaks.lang + '-hero'} />
          <About t={t} />
          <Experience t={t} />
          <Projects t={t} />
          <Skills t={t} />
          <Education t={t} />
          <Contact t={t} />

          <div
            style={{
              marginTop: '3rem',
              paddingTop: '1.2rem',
              borderTop: '1px dashed var(--border)',
              color: 'var(--fg-mute)',
              fontSize: '0.82em',
            }}
          >
            <div>
              <span className="accent">$</span> echo "EOF"
            </div>
            <div style={{ marginTop: '0.3rem' }}>
              {t.ui.footerNote} · {t.ui.bootLine} <kbd>⌘/Ctrl</kbd> + <kbd>K</kbd>{' '}
              {t.ui.bootAction}.
            </div>
          </div>
        </main>

        <StatusBar meta={t.meta} lang={tweaks.lang} theme={tweaks.theme} />
      </div>

      {tweaksOpen && (
        <TweaksPanel
          tweaks={tweaks}
          setTweaks={setTweaks}
          t={t}
          onClose={() => setTweaksOpen(false)}
        />
      )}
    </div>
  );
}
