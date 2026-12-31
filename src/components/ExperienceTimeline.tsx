import { experiences, recognitions } from '@/content/site';

export function ExperienceTimeline({ compact = false }: { compact?: boolean }) {
  return <div className={`experience-layout${compact ? ' is-compact' : ''}`}>
    <div className="experience-list">{experiences.map((experience, index) => <article className="experience-item" key={experience.place}>
      <div className="experience-marker" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span></div>
      <div className="experience-copy"><div className="experience-meta"><span>{experience.timeframe}</span>{!compact && <span>{experience.role}</span>}</div><h3>{experience.place}</h3><p>{experience.description}</p></div>
    </article>)}</div>
    <aside className="recognition-board"><span className="retro-label">GOOD THINGS COLLECTED</span><ul>{recognitions.map(item => <li key={item}><span className="collectible-star" aria-hidden="true">✦</span>{item}</li>)}</ul></aside>
  </div>;
}
