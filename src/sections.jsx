import { useEffect, useState } from 'react';
import { AnimatedSection, Prompt, Streamer, Typewriter } from './components.jsx';

export function Hero({ t, onReady }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (phase === 2) onReady && onReady();
  }, [phase, onReady]);

  return (
    <section id="whoami" className="hero">
      <div className="hero-line">
        <Prompt path="~" />
        <span className="cmd">&nbsp;</span>
        {phase === 0 ? (
          <>
            <Typewriter
              text={t.hero.cmd}
              speed={80}
              onDone={() => setTimeout(() => setPhase(1), 250)}
            />
            <span className="cursor inline"></span>
          </>
        ) : (
          <span className="cmd">{t.hero.cmd}</span>
        )}
      </div>

      {phase >= 1 && (
        <div className="hero-output fade-in">
          <div className="muted" style={{ fontSize: '0.85em', marginBottom: '0.4rem' }}>
            <span className="magenta">// resolved:</span> identity.profile
          </div>
          <h1 className="hero-name">
            {phase === 1 ? (
              <Streamer text={t.hero.name} wordDelay={60} onDone={() => setPhase(2)} />
            ) : (
              t.hero.name
            )}
          </h1>
          {phase >= 2 && (
            <div className="fade-in">
              <div className="hero-title">
                <span className="dim">role:</span>&nbsp;
                <span className="accent">{t.hero.title}</span>
              </div>
              <div className="hero-title">
                <span className="dim">focus:</span>&nbsp;
                {t.hero.subtitle}
              </div>
              <div className="hero-meta">
                <span>📍 {t.hero.location}</span>
                <span>{t.hero.remote}</span>
                <span>
                  <a className="link" href={`mailto:${t.hero.contact}`}>
                    {t.hero.contact}
                  </a>
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export function About({ t }) {
  return (
    <AnimatedSection id="about" cmd={t.about.cmd} comment="profile">
      {t.about.paragraphs.map((p, i) => (
        <p key={i} style={{ marginTop: 0, marginBottom: '0.8rem', maxWidth: '78ch' }}>
          {p}
        </p>
      ))}
      <div className="stats">
        {t.stats.map((s, i) => (
          <div className="stat" key={i}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}

export function Experience({ t }) {
  return (
    <AnimatedSection
      id="experience"
      cmd={t.experience.cmd}
      comment={`${t.experience.items.length} entries`}
    >
      {t.experience.items.map((exp, i) => (
        <div className="panel glow" key={i}>
          <div className="panel-head">
            <div>
              <div className="panel-title">
                <span className="accent">{exp.role}</span>
                <span className="dim"> @ </span>
                <span>{exp.company}</span>
              </div>
              <div className="panel-sub">{exp.location}</div>
            </div>
            <div className="panel-date">{exp.date}</div>
          </div>
          <ul className="bullets">
            {exp.bullets.map((b, j) => (
              <li key={j} dangerouslySetInnerHTML={{ __html: b }}></li>
            ))}
          </ul>
          <div className="tags">
            {exp.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </AnimatedSection>
  );
}

export function Projects({ t }) {
  return (
    <AnimatedSection
      id="projects"
      cmd={t.projects.cmd}
      comment={`${t.projects.items.length} items`}
    >
      {t.projects.items.map((p, i) => (
        <div className="panel glow" key={i}>
          <div className="panel-head">
            <div>
              <div className="panel-title">
                <span className="dim">./</span>
                <span className="accent">{p.name}</span>
                {p.ai && (
                  <span className="tag ai" style={{ marginLeft: '0.5rem' }}>
                    AI
                  </span>
                )}
              </div>
              <div className="panel-sub">{p.tagline}</div>
            </div>
            <div className="panel-date">{p.stats}</div>
          </div>
          <p style={{ margin: '0.5rem 0 0', maxWidth: '78ch' }}>{p.description}</p>
          <div className="tags">
            {p.stack.map((s) => (
              <span className="tag" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </AnimatedSection>
  );
}

export function Skills({ t }) {
  return (
    <AnimatedSection id="skills" cmd={t.skills.cmd} comment="json">
      <div className="skills-grid">
        {t.skills.categories.map((cat) => (
          <div className="skill-cat" key={cat.name}>
            <div className="skill-cat-name">{cat.name}</div>
            <div className="skill-items">
              {cat.items.map((it) => (
                <span className="skill-item" key={it}>
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}

export function Education({ t }) {
  return (
    <AnimatedSection id="education" cmd={t.education.cmd}>
      {t.education.items.map((e, i) => (
        <div className="panel" key={i}>
          <div className="panel-head">
            <div>
              <div className="panel-title accent">{e.degree}</div>
              <div className="panel-sub">{e.school}</div>
            </div>
            <div className="panel-date">{e.date}</div>
          </div>
        </div>
      ))}
      {t.education.certifications && (
        <div className="panel">
          <div className="panel-title amber" style={{ marginBottom: '0.6rem' }}>
            <span className="dim">#</span> {t.education.certifications.label}
          </div>
          {t.education.certifications.items.map((c) => (
            <div key={c.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.35rem' }}>
              <div>
                {c.href ? (
                  <a className="link" href={c.href} target="_blank" rel="noopener noreferrer">{c.name}</a>
                ) : (
                  <span>{c.name}</span>
                )}
                <span className="dim" style={{ fontSize: '0.82em', marginLeft: '0.5rem' }}>— {c.issuer}</span>
              </div>
              <span className="panel-date" style={{ fontSize: '0.8em' }}>{c.date}</span>
            </div>
          ))}
        </div>
      )}
      <div className="panel">
        <div className="panel-title amber" style={{ marginBottom: '0.4rem' }}>
          <span className="dim">#</span> {t.education.languages.label}
        </div>
        <div className="skill-items">
          {t.education.languages.items.map((l) => (
            <span className="skill-item" key={l.name}>
              <strong>{l.name}</strong> <span className="dim">— {l.level}</span>
            </span>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

export function Contact({ t }) {
  return (
    <AnimatedSection id="contact" cmd={t.contact.cmd}>
      <p className="muted" style={{ marginTop: 0, maxWidth: '78ch' }}>
        # {t.contact.note}
      </p>
      <div className="contact-grid">
        {t.contact.items.map((c) => {
          const inner = (
            <>
              <span className="contact-key">{c.key}:</span>
              <span className="contact-val">{c.val}</span>
            </>
          );
          return c.href ? (
            <a
              key={c.key}
              className="contact-row"
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {inner}
            </a>
          ) : (
            <div key={c.key} className="contact-row" style={{ cursor: 'default' }}>
              {inner}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: '1rem' }}>
        <a
          className="chip active"
          href="uploads/Isaias_Lopez_Tzec_CV.pdf"
          download="Isaias_Lopez_Tzec_CV.pdf"
          style={{ textDecoration: 'none', display: 'inline-block' }}
        >
          ↓ {t.contact.cta}
        </a>
      </div>
    </AnimatedSection>
  );
}
