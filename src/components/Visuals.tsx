/** Illustrations géométriques décoratives ; elles ne représentent pas des résultats de projet. */
export function ResearchShape() {
  const points = Array.from({ length: 32 }, (_, i) => Array.from({ length: 48 }, (_, j) => {
    const a = i / 32 * Math.PI * 2;
    const b = j / 48 * Math.PI * 2;
    const r = 126 + 49 * Math.cos(a);
    const x = r * Math.cos(b);
    const y = r * Math.sin(b);
    const z = 49 * Math.sin(a);
    return { x: 230 + x * 0.94 + z * 0.34, y: 210 + y * 0.5 - z * 0.86, opacity: 0.2 + (Math.sin(b) + 1) * 0.36 };
  })).flat();
  return <svg viewBox="0 0 460 430" className="research-shape" aria-hidden="true">
    <defs><radialGradient id="glow"><stop stopColor="#b9f08b" stopOpacity=".09" /><stop offset="1" stopColor="#b9f08b" stopOpacity="0" /></radialGradient></defs>
    <circle cx="230" cy="210" r="210" fill="url(#glow)" />
    <g className="shape-orbit"><ellipse cx="230" cy="210" rx="213" ry="95" fill="none" stroke="currentColor" strokeOpacity=".16" transform="rotate(-36 230 210)" /><path d="M230 10v30m0 340v30M20 210h30m360 0h30" stroke="currentColor" strokeOpacity=".35" /></g>
    <g className="point-cloud">{points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="1.25" fill="currentColor" opacity={p.opacity} />)}</g>
    <text x="33" y="355" className="math-label">f(x) = ∑ wᵢ φᵢ(x)</text>
    <text x="340" y="75" className="math-label">ℝⁿ</text>
  </svg>;
}

export function ProjectVisual({ kind }: { kind: 'plans' | 'network' | 'router' | 'clusters' }) {
  return <svg viewBox="0 0 500 235" className={`project-visual ${kind}`} aria-hidden="true">
    <defs><pattern id={`grid-${kind}`} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" strokeWidth=".5" opacity=".1" /></pattern></defs>
    <rect width="500" height="235" fill={`url(#grid-${kind})`} />
    {kind === 'plans' && <g fill="none" strokeWidth="1.5"><g stroke="currentColor" opacity=".35" transform="translate(98 32)"><path d="M0 0h225v160H0zM0 65h225M65 0v160M150 0v65M65 110h160M150 110v50" /><path d="M18 18h28v30H18zM85 20h40v26H85zM172 15h34v32h-34z" /></g><g stroke="currentColor" transform="translate(135 48)"><path d="M0 0h225v160H0zM0 65h225M65 0v160M150 0v65M65 110h160M150 110v50" /><path d="M18 18h28v30H18zM85 20h40v26H85z" /></g><rect x="289" y="48" width="64" height="63" stroke="#e9b08c" strokeDasharray="5 4" rx="4" /><circle cx="353" cy="48" r="4" fill="#e9b08c" stroke="none" /></g>}
    {kind === 'network' && <g fill="none" stroke="currentColor"><path d="M80 160Q160 -30 250 100T420 65M80 160Q230 235 350 170M250 100l100 70M250 100L150 60M350 170Q415 120 420 65" opacity=".5" />{[[80,160],[250,100],[420,65],[350,170],[150,60]].map(([x,y],i) => <g key={i}><circle cx={x} cy={y} r="17" opacity=".2" /><circle cx={x} cy={y} r="5" fill="currentColor" /></g>)}</g>}
    {kind === 'router' && <g fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M80 65h90v105H80zM214 75h104v85H214zM363 65h60v105h-60zM170 118h44m104 0h45" opacity=".6" /><path d="M94 85h60m-60 16h60m-60 16h35m-35 16h45M230 97h72m-72 15h48m-48 15h60" opacity=".5" /><rect x="235" y="137" width="9" height="5" fill="currentColor" /><rect x="250" y="137" width="9" height="5" fill="currentColor" /><circle cx="393" cy="92" r="7" /><circle cx="393" cy="141" r="7" /><path d="M194 110v16m146-16v16" strokeWidth="5" /></g>}
    {kind === 'clusters' && <g>{Array.from({ length: 75 }, (_, i) => { const group = i % 3; const t = i * 2.4; const r = 8 + Math.sqrt(Math.floor(i / 3)) * 8; return <circle key={i} cx={[160,280,338][group] + Math.cos(t) * r} cy={[96,150,78][group] + Math.sin(t) * r * .8} r={3} fill={['#b9f08b','#93bcd2','#d4b0d7'][group]} opacity=".8" />; })}<path d="M95 195h330M95 195V35" fill="none" stroke="currentColor" opacity=".3" /></g>}
  </svg>;
}

export function Icon({ name }: { name: 'sun' | 'moon' | 'menu' | 'close' | 'file' | 'github' | 'plus' | 'globe' }) {
  const paths = {
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
    moon: <path d="M20.5 13A9 9 0 0 1 11 3.5 9 9 0 1 0 20.5 13Z" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    file: <><path d="M13 3H5v18h14V9zM13 3v6h6M8 13h8m-8 4h6" /></>,
    github: <><path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.4a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.3a5 5 0 0 0-1.4-3.5 4.7 4.7 0 0 0-.1-3.5S17.4 2.7 15 4.3a12 12 0 0 0-6 0C6.6 2.7 5.5 3 5.5 3a4.7 4.7 0 0 0-.1 3.5A5 5 0 0 0 4 10c0 4.9 3 6 5.8 6.3A3 3 0 0 0 9 18.6V22" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
