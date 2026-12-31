'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { WorkshopScene } from './WorkshopScene';
import { WorkshopIntro } from './WorkshopIntro';
import { CareerJournal } from './CareerJournal';
import { ProjectWorkbench } from './ProjectWorkbench';
import { MiniGolf } from './MiniGolf';
import { Mailbox } from './Mailbox';
import { designWork, experienceSections, siteLinks } from '@/content/site';

const awards = ['HealthLink Hackathon · Winner', 'HumanityHacks · Winner', 'Grace Hopper Celebration · Scholar 2026', 'AWS Certified Cloud Practitioner'];

export function HomePortfolio() {
  const [object, setObject] = useState('desk');
  const [award, setAward] = useState(0);
  const objects = [
    ['desk', 'Computer', '#work'], ['journal', 'Journal', '#experience'], ['sketch', 'Sketchbook', '#design']
  ];
  return <div className="portfolio-shell">
    <SiteHeader />
    <main>
      <section className="portfolio-hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><i aria-hidden="true" /> DATA SCIENCE · UC SAN DIEGO</div>
          <h1>Hi, I’m Urvi <em>Vasishtha.</em></h1>
          <p>I’m a Data Science student at UC San Diego building data-driven products, scalable software, and human-centered technology.</p>
          <div className="hero-credentials">Previously at nOps <b>·</b> 2× Hackathon Winner <b>·</b> Grace Hopper Celebration Scholar 2026</div>
          <div className="availability"><i aria-hidden="true" /> Seeking Summer 2027 internship opportunities</div>
          <div className="hero-actions"><a className="primary-action" href="#work">Explore My Work ↗</a><a className="secondary-action" href="#experience">View Experience →</a><a className="secondary-action" href={siteLinks.resume} download>Download Résumé ↓</a></div>
        </div>
        <div className="hero-art">
          <div className="art-top"><span><i /> STARLIGHT WORKSHOP</span><span>TWILIGHT</span></div>
          <WorkshopScene />
          <div className="scene-objects" aria-label="Workshop objects">
            {objects.map(([key,label,href])=><a key={key} href={href} onFocus={()=>setObject(key)} onPointerEnter={()=>setObject(key)} onClick={()=>setObject(key)} className={object===key?'is-selected':''}>{label} ↗</a>)}
          </div>
          <div className="art-bottom"><span>{object === 'desk' ? 'Computer · Engineering projects' : object === 'journal' ? 'Journal · Professional experience' : 'Sketchbook · Product design'}</span></div>
        </div>
      </section>

      <section className="journey-section career-section" id="experience">
        <div className="section-heading"><span className="eyebrow">01 · CAREER JOURNAL</span><h2>Experience</h2><p>Engineering, research, and product work across teams.</p></div>
        <CareerJournal />
        <Link className="section-link" href="/experience">Read the full experience journal →</Link>
      </section>
      <section className="journey-section" id="work">
        <div className="section-heading"><span className="eyebrow">02 · DEVELOPER WORKBENCH</span><h2>Selected engineering</h2><p>Explore the problems, tools, and systems behind my builds.</p></div>
        <ProjectWorkbench />
        <Link className="section-link" href="/engineering">View the project collection →</Link>
      </section>
      <section className="journey-section design-section" id="design">
        <div className="section-heading"><span className="eyebrow">03 · SKETCHBOOK</span><h2>Design & product thinking</h2><p>Research, decisions, and interfaces that make a product useful.</p></div>
        <div className="design-spreads">
          <article><div className="design-visual clay-visual" aria-hidden="true"><span> MUDLILY </span><i /></div><div><h3>{designWork[0].name}</h3><p>At Cornerstone, I analyzed 300+ customer survey responses and translated findings into user flows, prototypes, and recommendations for the studio redesign.</p><a className="text-link" href={designWork[0].href} target="_blank" rel="noreferrer">View team presentation ↗</a></div></article>
          <article><div className="design-visual"><Image src="/images/advoc8-dashboard.png" alt="Advoc8 sample dashboard" width={800} height={500} unoptimized /></div><div><h3>Advoc8</h3><p>Designed a workflow that organizes symptom records into an Evidence Brief for appointment discussions.</p><Link className="text-link" href="/design#advoc8">Explore the design →</Link></div></article>
        </div>
      </section>
      <section className="journey-section community-section" id="community">
        <div className="section-heading"><span className="eyebrow">04 · COMMUNITY</span><h2>Leadership & recognition</h2></div>
        <div className="community-board"><article><h3>EDGE · Director & Outreach Chair</h3><p>{experienceSections[2].entries[0].description[0]}</p><div className="metric-strip"><span><b>300+</b> students</span><span><b>80+</b> mentors</span></div><p>Additional involvement includes Women in Computing, SASE, Girls Who Code, and First Tee.</p></article>
          <div className="award-shelf"><h3>Recognition shelf</h3>{awards.map((name,index)=><button type="button" key={name} aria-pressed={award===index} onClick={()=>setAward(index)}><span aria-hidden="true">✦</span> {name}</button>)}<p role="status">{awards[award]}</p></div>
        </div>
        <Link className="section-link" href="/experience#leadership">More campus involvement →</Link>
      </section>
      <section className="journey-section" id="about">
        <div className="section-heading"><span className="eyebrow">05 · ABOUT ME</span><h2>Beyond the workbench</h2></div>
        <div className="about-summary"><p>I’m studying Data Science at UC San Diego, with a Cognitive Science minor and Machine Learning specialization. Expected graduation June 2029. Outside technology, I enjoy golf, cafés, and the beach.</p><div className="skill-groups">{[['Languages','Python','TypeScript','SQL'],['Engineering','React','AWS','Terraform'],['Data & design','Machine learning','Figma']].map(([group,...skills])=><div key={group}><b>{group}</b><div className="skill-chips">{skills.map(skill=><span key={skill}>{skill}</span>)}</div></div>)}</div></div>
        <Link className="section-link" href="/about">Read more about me →</Link>
      </section>
      <section className="journey-section golf-section" id="golf"><div className="section-heading"><span className="eyebrow">OPTIONAL · OUTDOOR COURSE</span><h2>Mini golf</h2><p>Adjust your aim and power, then putt around the hedge to the flag.</p></div><MiniGolf /></section>
      <section className="journey-section contact-section" id="contact">
        <div><a className="mailbox-link" href={siteLinks.email} aria-label="Email Urvi"><Mailbox /></a><span className="eyebrow">06 · CONTACT</span><h2>Let’s stay in touch.</h2><p>Seeking Summer 2027 internships in data, engineering, and product.</p>
          <div className="hero-actions"><a className="primary-action" href={siteLinks.email}>Email Urvi ↗</a><a className="secondary-action" href={siteLinks.linkedIn}>LinkedIn ↗</a><a className="secondary-action" href={siteLinks.github}>GitHub ↗</a><a className="secondary-action" href={siteLinks.resume} download>Résumé ↓</a></div>
        </div><WorkshopScene night />
      </section>
    </main>
    <SiteFooter />
    <WorkshopIntro />
  </div>;
}
