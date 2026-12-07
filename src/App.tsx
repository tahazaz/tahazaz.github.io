import { useEffect, useState } from 'react';
import { copy, evidenceRows, navigation, profile, projects, researchAreas, skillGroups, type Language, type Localized, type Project } from './content';
import { Icon, ProjectVisual, ResearchShape } from './components/Visuals';

function readPreference(key: string) { try { return localStorage.getItem(key); } catch { return null; } }
function savePreference(key: string, value: string) { try { localStorage.setItem(key, value); } catch { /* Preferences are optional. */ } }
function fileUrl(path: string) { return /^(https?:|mailto:)/.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`; }

export default function App() {
  const [lang, setLang] = useState<Language>(() => (new URLSearchParams(location.search).get('lang') || readPreference('tz-lang')) === 'en' ? 'en' : 'fr');
  const [theme, setTheme] = useState(() => readPreference('tz-theme') === 'light' ? 'light' : 'dark');
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState<'all' | 'personal' | 'academic'>('all');
  const t = (value: Localized) => value[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `Taha Zazari — ${lang === 'fr' ? 'E-portfolio' : 'Engineering Portfolio'}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(copy.intro));
    savePreference('tz-lang', lang);
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101619' : '#f7f9f5');
    savePreference('tz-theme', theme);
  }, [theme]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return <>
    <a className="skip-link" href="#main">{t(copy.skip)}</a>
    <header className="site-header">
      <div className="shell header-inner">
        <a href="#accueil" className="brand" aria-label="Taha Zazari — Accueil / Home"><span className="monogram">tz<span>.</span></span><span className="brand-name">TAHA ZAZARI</span></a>
        <nav className="desktop-nav" aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'}>
          {[2,5,4,7].map(i => <a href={`#${navigation[i][0]}`} key={i}>{i === 7 ? (lang === 'fr' ? 'Recherche' : 'Research') : t(navigation[i][1])}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label={lang === 'fr' ? 'Langue' : 'Language'}><button type="button" aria-pressed={lang === 'fr'} onClick={() => setLang('fr')} lang="fr">FR</button><span>/</span><button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en">EN</button></div>
          <button type="button" className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={t(theme === 'dark' ? copy.light : copy.dark)}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
          <a className="header-contact" href="#contact">{t(navigation[9][1])}</a>
          <button type="button" className="icon-button menu-button" aria-label={t(menu ? copy.close : copy.menu)} aria-expanded={menu} aria-controls="full-navigation" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
        </div>
      </div>
      {menu && <nav id="full-navigation" className="full-nav shell" aria-label={lang === 'fr' ? 'Toutes les rubriques' : 'All sections'}>{navigation.map(([id,label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{t(label)}</a>)}</nav>}
    </header>

    <main id="main">
      <section id="accueil" className="shell hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="small-line" />{t(copy.eyebrow)}</p>
          <h1>Taha Zazari<span className="accent">.</span></h1>
          <h2>{t(copy.hero)}</h2>
          <p className="hero-intro">{t(copy.intro)}</p>
          <div className="flex flex-wrap gap-3 hero-buttons"><a className="button primary" href="#projets">{t(copy.explore)}</a><a className="button secondary" href="#formation">{t(copy.journey)}</a></div>
          <div className="hero-school"><span className="school-symbol">N7</span><span>Toulouse INP – ENSEEIHT<small>{t(copy.engineering)}</small></span></div>
        </div>
        <div className="hero-art"><div className="art-caption"><span>AI / MATH / SYSTEMS</span><span className="corner-cross">+</span></div><ResearchShape /><p className="art-note">{t(copy.illustration)}</p></div>
        <div className="hero-bottom"><span>{t(copy.heroNote)}</span><span>PORTFOLIO · 2026</span></div>
      </section>

      <section id="apropos" className="section shell about-layout">
        <div className="portrait-card">{profile.photo ? <img src={fileUrl(profile.photo)} alt="Taha Zazari" /> : <><div className="portrait-letters">TZ<span>.</span></div><div className="portrait-label"><span>{t(copy.photo)}</span><small>{t(copy.construction)}</small></div></>}</div>
        <div><SectionHeading label={t(copy.aboutLabel)} title={t(copy.aboutTitle)} /><p className="body-copy">{t(copy.aboutText)}</p><p className="body-copy muted">{t(copy.aboutMore)}</p><div className="about-foot"><span>Rabat</span><span className="location-line" /><span>Toulouse</span></div></div>
      </section>

      <div className="tinted-section"><section id="formation" className="section shell split-section">
        <SectionHeading label={t(copy.educationLabel)} title={t(copy.educationTitle)} />
        <div className="timeline"><article className="timeline-item"><p className="overline accent">{t(copy.current)}</p><h3>Toulouse INP – ENSEEIHT</h3><p>{t(copy.engineering)}</p><p className="muted">{t(copy.department)}</p></article><article className="timeline-item"><p className="overline muted">{t(copy.previous)}</p><h3>{t(copy.cpge)}</h3><p>{t(copy.cpgePlace)}</p><p className="small muted">{t(copy.educationDates)}</p></article></div>
      </section></div>

      <section id="experience" className="section shell split-section">
        <SectionHeading label={t(copy.experienceLabel)} title={t(copy.experienceTitle)} />
        <article className="experience-card"><div className="flex justify-between flex-wrap gap-3"><p className="overline accent">I-ETERIA</p><span className="small muted">{t(copy.internship)}</span></div><h3>Full Stack Developer</h3><p className="body-copy muted">{t(copy.experienceText)}</p><div className="tags"><span>Java</span><span>SQL</span><span>Frontend</span></div><p className="resource-note"><Icon name="file" />{t(copy.experienceNote)}</p></article>
      </section>

      <section id="competences" className="section shell bordered-section">
        <SectionHeading label={t(copy.skillsLabel)} title={t(copy.skillsTitle)} text={t(copy.skillsNote)} />
        <div className="grid md:grid-cols-3 gap-6 skills-grid">{skillGroups.map((group,i) => <article className="skill-group" key={i}><div className="skill-symbol" aria-hidden="true">{['⌘', '∑', 'ƒ'][i]}</div><h3>{t(group.title)}</h3><p className="muted">{t(group.text)}</p><div className="tags">{group.tags.map((tag,j) => <span key={j}>{typeof tag === 'string' ? tag : t(tag)}</span>)}</div></article>)}</div>
      </section>

      <div className="tinted-section"><section id="projets" className="section shell">
        <div className="project-heading"><SectionHeading label={t(copy.projectsLabel)} title={t(copy.projectsTitle)} text={t(copy.projectsIntro)} /><div className="filter-group" aria-label={lang === 'fr' ? 'Filtrer les projets' : 'Filter projects'}>{(['all','personal','academic'] as const).map(f => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{t(copy[f])}</button>)}</div></div>
        <div className="grid md:grid-cols-2 gap-6 project-grid">{projects.filter(p => filter === 'all' || p.category === filter).map(project => <ProjectCard key={project.id} project={project} lang={lang} />)}</div>
      </section></div>

      <section id="preuves" className="section shell">
        <SectionHeading label={t(copy.evidenceLabel)} title={t(copy.evidenceTitle)} text={t(copy.evidenceIntro)} />
        <div className="evidence-table" role="table" aria-label={t(copy.evidenceLabel)}><div className="evidence-row evidence-head" role="row"><span role="columnheader">{t(copy.skill)}</span><span role="columnheader">{t(copy.realization)}</span><span role="columnheader">{t(copy.proof)}</span></div>{evidenceRows.map((row,i) => {
          const report = row.target === 'experience' ? profile.internshipReport : projects.find(project => `project-${project.id}` === row.target)?.report;
          return <div className="evidence-row" role="row" key={i}><strong role="cell">{t(row.skill)}</strong><span role="cell"><a href={`#${row.target}`} onClick={() => { setFilter('all'); requestAnimationFrame(() => document.getElementById(row.target)?.scrollIntoView()); }}>{t(row.work)}</a></span><span role="cell" className="pending"><Icon name="file" />{report ? <a href={fileUrl(report)} target="_blank" rel="noopener noreferrer">{t(copy.evidence)}</a> : t(copy.construction)}</span></div>;
        })}</div>
      </section>

      <section id="recherche" className="section shell research-section">
        <div className="research-copy"><SectionHeading label={t(copy.researchLabel)} title={t(copy.researchTitle)} /><p className="body-copy muted">{t(copy.researchIntro)}</p><p className="small muted research-note">{t(copy.researchNote)}</p></div>
        <div className="research-list"><p className="overline muted">{t(copy.interests)}</p>{researchAreas.map((area,i) => <div key={i} className="research-area"><span>{t(area)}</span><span className="accent" aria-hidden="true">+</span></div>)}</div>
      </section>

      <section id="mobilite" className="section shell">
        <SectionHeading label={t(copy.mobilityLabel)} title={t(copy.mobilityTitle)} text={t(copy.mobilityIntro)} />
        <div className="grid md:grid-cols-2 gap-6 mobility-grid">{['Cranfield University','Georgia Tech'].map((school,i) => <article className="mobility-card" key={school}><div className="flex justify-between items-center"><Icon name="globe" /><span className="small muted">{i === 0 ? (lang === 'fr' ? 'Royaume-Uni' : 'United Kingdom') : (lang === 'fr' ? 'États-Unis' : 'United States')}</span></div><h3>{school}</h3><span className="status">{t(copy.planned)}</span><p className="small muted">{t(copy.mobilityNote)}</p></article>)}</div>
      </section>

      <section id="contact" className="contact-section"><div className="shell contact-grid"><div><SectionHeading label={t(copy.contactLabel)} title={t(copy.contactTitle)} /><p className="muted body-copy">{t(copy.contactIntro)}</p><a className="button primary" href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" />{t(copy.github)}</a></div><div className="contact-resources"><div className="contact-resource"><Icon name="file" /><div>{profile.cv[lang] ? <a href={fileUrl(profile.cv[lang]!)} download>{t(copy.download)}</a> : <span>{t(copy.cvNote)}</span>}</div></div><div className="contact-resource"><span className="at-sign">@</span>{profile.email ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : <span>{t(copy.emailNote)}</span>}</div>{profile.linkedin && <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}</div></div></section>
    </main>
    <footer className="shell footer"><div className="footer-top"><a className="brand" href="#accueil"><span className="monogram">tz<span>.</span></span><span>{t(copy.footer)}</span></a><a className="small text-link" href="#accueil">{t(copy.top)}</a></div><nav className="footer-nav" aria-label={lang === 'fr' ? 'Plan du site' : 'Site map'}>{navigation.map(([id,label]) => <a key={id} href={`#${id}`}>{t(label)}</a>)}</nav><div className="footer-bottom"><span>© 2026 Taha Zazari</span><span>{t(copy.privacy)}</span></div></footer>
  </>;
}

function SectionHeading({ label, title, text }: { label: string; title: string; text?: string }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2>{title}</h2>{text && <p className="muted body-copy">{text}</p>}</div>;
}

function ProjectCard({ project, lang }: { project: Project; lang: Language }) {
  const t = (value: Localized) => value[lang];
  const translatedTags = project.tags.map(tag => lang === 'en' ? ({ IA: 'AI', 'Plans industriels': 'Industrial drawings' }[tag] || tag) : tag);
  return <article className="project-card" id={`project-${project.id}`}>
    <div className="project-image"><ProjectVisual kind={project.visual} /><span className="image-label">{lang === 'fr' ? 'Illustration conceptuelle' : 'Concept illustration'}</span><span className="project-category">{t(copy[project.category])}</span></div>
    <div className="project-content"><p className="overline project-status">{t(project.category === 'personal' ? copy.development : copy.academicProject)}</p><h3>{t(project.title)}</h3><p className="muted project-description">{t(project.description)}</p><div className="tags">{translatedTags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <details className="project-details"><summary>{t(copy.details)}<Icon name="plus" /></summary><div className="details-content"><p><strong>{t(copy.results)}</strong><br /><span className="muted">{t(copy.construction)}</span></p>{(['report','demo','source'] as const).map(type => <div className="project-resource" key={type}><span>{t(copy[type === 'report' ? 'evidence' : type])}</span>{project[type] ? <a href={fileUrl(project[type]!)} target="_blank" rel="noopener noreferrer">{lang === 'fr' ? 'Consulter' : 'Open'}</a> : <span className="muted">{t(copy.construction)}</span>}</div>)}</div></details>
    </div>
  </article>;
}
