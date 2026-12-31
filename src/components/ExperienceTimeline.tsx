import { education, experienceSections } from '@/content/site';
import { ScrollReveal } from '@/components/ScrollReveal';

const sectionNotes: Record<(typeof experienceSections)[number]['id'], string> = {
  professional: 'Teams, products, and people I have worked alongside.',
  entrepreneurship: 'Building a product from the first question onward.',
  leadership: 'Making room for more people to learn and build.',
  'research-recognition': 'Programs, milestones, and work outside the job title.'
};

export function ExperienceTimeline() {
  return <>
    <nav className="experience-index" aria-label="Jump to an experience category">
      {experienceSections.map((section, index) => <a href={`#${section.id}`} key={section.id}>
        <span>{String(index + 1).padStart(2, '0')}</span>{section.title}<i aria-hidden="true">↓</i>
      </a>)}
    </nav>

    <div className="experience-chapters">
      {experienceSections.map((section, sectionIndex) => {
        const recognition = section.id === 'research-recognition';
        return <section className={`experience-chapter experience-chapter--${section.accent}`} id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
          <header className="experience-chapter__heading">
            <span className="experience-chapter__number">CHAPTER {String(sectionIndex + 1).padStart(2, '0')}</span>
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            <p>{sectionNotes[section.id]}</p>
          </header>

          <div className={recognition ? 'recognition-shelf' : 'experience-cards'}>
            {section.entries.map((entry, entryIndex) => {
              const links = 'links' in entry ? entry.links : undefined;
              const badges = 'badges' in entry ? entry.badges : undefined;
              const skills = 'skills' in entry ? entry.skills : undefined;
              const description = 'description' in entry ? entry.description : undefined;
              const featured = 'featured' in entry && entry.featured;

              if (recognition) return <ScrollReveal key={entry.name} delay={Math.min(entryIndex * 45, 270)}>
                <article className="recognition-item">
                  <span className="recognition-item__seal" aria-hidden="true" />
                  <div><span className="experience-entry-label">{entry.period}</span><h3>{entry.name}</h3><p>{entry.role}</p></div>
                </article>
              </ScrollReveal>;

              return <ScrollReveal key={entry.name} delay={Math.min(entryIndex * 65, 260)}>
                <article className={`experience-card${featured ? ' experience-card--featured' : ''}`}>
                  <div className="experience-card__meta"><span className="experience-card__seal" aria-hidden="true">{String(entryIndex + 1).padStart(2, '0')}</span><span>{entry.period}</span></div>
                  <div className="experience-card__body">
                    <div className="experience-card__title"><div><h3>{entry.name}</h3><p>{entry.role}</p></div>{featured && <span className="experience-card__flag">FEATURED NOTE</span>}</div>
                    {description?.map((paragraph) => <p className="experience-card__description" key={paragraph}>{paragraph}</p>)}
                    {badges && <ul className="experience-badges" aria-label={`${entry.name} highlights`}>{badges.map((badge) => <li key={badge}>{badge}</li>)}</ul>}
                    {skills && <div className="experience-skills"><span>TOOLS & PRACTICE</span><ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>}
                    {links && <div className="experience-links">{links.map((link) => <a href={link.href} key={link.label} target={link.href.startsWith('/') ? undefined : '_blank'} rel={link.href.startsWith('/') ? undefined : 'noreferrer'}>{link.label}<span aria-hidden="true"> ↗</span></a>)}</div>}
                  </div>
                </article>
              </ScrollReveal>;
            })}
          </div>
        </section>;
      })}
    </div>

    <section className="experience-education" aria-labelledby="education-title">
      <header><span className="experience-chapter__number">ROOTS</span><h2 id="education-title">Education</h2></header>
      <div>{education.map((item) => <article key={item.school}><span className="experience-education__mark" aria-hidden="true" /><section><h3>{item.school}</h3><strong>{item.degree}</strong><p>{item.detail}</p></section></article>)}</div>
    </section>
  </>;
}
