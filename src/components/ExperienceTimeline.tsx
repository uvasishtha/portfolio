import { education, experiences, recognitions } from '@/content/site';

export function ExperienceTimeline() {
  return <div className="experience-layout">
    <div className="experience-list">{experiences.map(experience => <article className="experience-item" key={experience.place}>
      <div className="experience-meta"><span>{experience.timeframe}</span><span>{experience.role}</span></div>
      <div className="experience-copy"><h2>{experience.place}</h2><p>{experience.description}</p></div>
    </article>)}</div>
    <aside className="experience-side">
      <section className="recognition-board"><h2>Recognition</h2><ul>{recognitions.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section className="education-board"><h2>Education</h2>{education.map(item => <article key={item.school}><h3>{item.school}</h3><strong>{item.degree}</strong><p>{item.detail}</p></article>)}</section>
    </aside>
  </div>;
}
