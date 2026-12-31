'use client';

import { useState } from 'react';
import { experienceSections } from '@/content/site';

const entries = [...experienceSections[0].entries, experienceSections[1].entries[0], experienceSections[2].entries[0]];
const systems = [
  ['React portal', 'Built 12+ React components for the Clara portal, connecting interface work with platform workflows.'],
  ['GCP integration', 'Implemented Google Cloud Marketplace integrations and backend connections.'],
  ['AWS infrastructure', 'Automated AWS infrastructure with Terraform.'],
  ['Delivery', 'Used GitHub Actions for CI/CD automation and production delivery.']
];

export function CareerJournal() {
  const [selected, setSelected] = useState(0);
  const [system, setSystem] = useState(0);
  const entry = entries[selected];
  return <div className="career-journal">
    <div className="career-select" aria-label="Select an experience">
      {entries.map((item, index) => <button key={item.name} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <span className="career-monogram" aria-hidden="true">{item.name.slice(0,2)}</span>
        <span><b>{item.name}</b><small>{item.role}</small></span><i aria-hidden="true">→</i>
      </button>)}
    </div>
    <article className="career-detail" aria-live="polite">
      <div className="eyebrow">{'period' in entry ? entry.period : 'CAREER JOURNAL'}</div>
      <h3>{entry.name}</h3><p className="career-role">{entry.role}</p>
      {entry.description?.map(text => <p key={text}>{text}</p>)}
      {selected === 0 && <>
        <div className="metric-strip"><span><b>20+</b> production PRs</span><span><b>12+</b> React components</span><span><b>~$5B</b> platform cloud spend visibility</span></div>
        <div className="system-diagram">
          <span className="eyebrow">EXPLORE THE ENGINEERING WORK</span>
          <div className="system-nodes">{systems.map(([name], index) => <button type="button" key={name} aria-pressed={system === index} onClick={() => setSystem(index)}>{name}</button>)}</div>
          <p>{systems[system][1]}</p>
        </div>
      </>}
      {'skills' in entry && <div className="skill-chips">{entry.skills.map(skill => <span key={skill}>{skill}</span>)}</div>}
      {'links' in entry && entry.links.map(link => <a className="text-link" key={link.href} href={link.href}>{link.label} ↗</a>)}
    </article>
  </div>;
}
