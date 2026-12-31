'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CsvDemo } from './CsvDemo';
import { projects } from '@/content/site';

const ordered = [projects[2], projects[0], projects[1], projects[3], projects[4], projects[5], { name: 'CSV Clinic', category: 'DATA CLEANING', description: 'Explore a small illustrative CSV cleaning example below.', stack: ['CSV'] }];
const flows: Record<string, string[]> = {
  Heatrace: ['CSV upload', 'Usage analytics', 'Dashboard'],
  GridStream: ['CAISO ingestion', 'DuckDB / dbt models', 'Forecasts & anomalies', 'Streamlit dashboard'],
  'WattWise SD': ['Utility bill', 'Extract consumption', 'Compare scenarios'],
  Advoc8: ['Symptom records', 'Structured brief', 'Appointment discussion']
};

const flowNotes: Record<string, string[]> = {
  Heatrace: ['The MVP accepts CSV data for AI usage analysis.', 'Usage records are organized for engineering analytics.', 'The interface presents usage insights. The separate deployment demo uses simulated data.'],
  GridStream: ['Recoverable ingestion brings CAISO electricity market data into the local platform.', 'DuckDB and dbt support tested analytical models.', 'Demand forecasts are evaluated alongside anomaly detection.', 'Streamlit presents the analytical results in an interactive dashboard.'],
  'WattWise SD': ['Start with utility bill data.', 'Extract consumption data and explore time-of-use patterns.', 'Compare load-redistribution savings scenarios and review recommendations.'],
  Advoc8: ['Organize user-entered symptom records.', 'Build a structured Evidence Brief from the records.', 'Use the brief to support an appointment discussion. The tool does not diagnose.']
};

export function ProjectWorkbench() {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const project = ordered[selected];
  const flow = flows[project.name] ?? [];
  return <div className="project-workbench">
    <div className="workbench-tabs" aria-label="Select project">{ordered.map((item, index) => <button key={item.name} type="button" aria-pressed={selected === index} onClick={() => { setSelected(index); setStep(0); }}>{item.name}</button>)}</div>
    <article className="workbench-detail">
      <div className="workbench-copy"><span className="eyebrow">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p>
        {'detail' in project && <p>{project.detail}</p>}
        <div className="skill-chips">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="card-links">{'href' in project && <a href={project.href} target="_blank" rel="noreferrer">GitHub ↗</a>}{'demo' in project && <a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}</div>
      </div>
      {flow.length > 0 && <div className="flow-board"><span className="eyebrow">SYSTEM FLOW</span>
        {flow.map((name, index) => <button type="button" key={name} aria-pressed={step === index} onClick={() => setStep(index)}><i>{String(index+1).padStart(2,'0')}</i>{name}</button>)}
        <p aria-live="polite">{flowNotes[project.name]?.[step]}</p>
      </div>}
      {project.name === 'Advoc8' && <div className="actual-preview"><Image src="/images/advoc8-dashboard.png" alt="Advoc8 sample dashboard" width={800} height={500} unoptimized /></div>}
      {project.name === 'CSV Clinic' && <CsvDemo />}
    </article>
  </div>;
}
