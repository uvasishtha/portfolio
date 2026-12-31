import Link from 'next/link';
import Image from 'next/image';
import { PageFrame } from '@/components/PageFrame';
import { PixelWorld } from '@/components/pixel-world/PixelWorld';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { ProjectEntry } from '@/components/projects/ProjectEntry';
import { SectionHeading } from '@/components/SectionHeading';
import { StarCollector } from '@/components/mini-game/StarCollector';
import { designWork, projects, siteLinks } from '@/content/site';

export default function HomePage() {
  return <PageFrame accent="pink">
    <section className="home-hero" id="about" aria-labelledby="hero-title">
      <div className="home-hero-inner content-width">
        <div className="hero-copy">
          <span className="hero-label"><span className="tiny-pixel" /> PLAYER 01</span>
          <h1 id="hero-title">Hi, I&apos;m <span>Urvi!</span></h1>
          <p className="hero-tagline">Building things with <strong>data</strong>, <strong>design</strong> &amp; <strong>code.</strong></p>
          <div className="hero-facts">
            <p><span className="fact-key">STUDYING AT</span><strong>UC San Diego</strong></p>
            <p><span className="fact-key">FOCUS</span><strong>Data Science + Cognitive Science (ML)</strong></p>
            <p><span className="fact-key">NEXT UP</span><strong>Seeking Summer 2027 internships</strong></p>
          </div>
          <div className="hero-actions">
            <Link className="action-button action-button--pink" href="#engineering">Explore my work <span aria-hidden="true">↓</span></Link>
            <a className="action-button action-button--paper" href={siteLinks.resume}>View résumé <span aria-hidden="true">↗</span></a>
          </div>
          <p className="hero-resume-note">Résumé available on request</p>
        </div>
        <div className="world-column">
          <div className="world-frame"><PixelWorld /><span className="world-corner world-corner--one" aria-hidden="true">PIXEL WORLD · 001</span><span className="world-corner world-corner--two" aria-hidden="true">UCSD ISLAND</span></div>
          <div className="world-caption"><span><i className="world-dot" /> A small world, drawn in code</span><span>MOVE TO WANDER · CLICK TO POP</span></div>
        </div>
      </div>
      <div className="hero-ground" aria-hidden="true"><span /><span /><span /></div>
    </section>

    <section className="proof-band" aria-label="Selected experience and recognition">
      <div className="content-width proof-band-inner"><span>FROM CAMPUS TO PRODUCTION</span><div><strong>nOps</strong><b>✳</b><strong>Grace Hopper Scholar 2026</strong><b>✳</b><strong>2× Hackathon Winner</strong></div><Link href="/experience">The longer story ↗</Link></div>
    </section>

    <section className="section engineering-section" id="engineering">
      <div className="content-width"><SectionHeading eyebrow="PROJECT INVENTORY · 01" title="Things I’ve been building" intro="Data tools, thoughtful software, and experiments that make messy problems easier to work with." link={{ href: '/engineering', label: 'All engineering projects' }} />
        <div className="featured-projects">
          <ProjectEntry project={projects[0]} index={0} featured />
          <ProjectEntry project={projects[1]} index={1} />
          <ProjectEntry project={projects[2]} index={2} />
        </div>
      </div>
    </section>

    <section className="section experience-section" id="experience">
      <div className="content-width"><SectionHeading eyebrow="QUEST LOG · REAL LIFE" title="Where I’ve put the work in" intro="The actual roles, teaching, and recognition behind the projects." link={{ href: '/experience', label: 'Experience details' }} /><ExperienceTimeline compact /></div>
    </section>

    <section className="section design-section" id="design">
      <div className="content-width"><SectionHeading eyebrow="DESIGN STUDIO · 02" title="Make it useful. Make it feel right." intro="A couple of projects where clear communication and careful interaction matter as much as the implementation." link={{ href: '/design', label: 'Explore design work' }} />
        <div className="case-study-grid">
          <article className="case-study case-study--mudlily"><div className="case-study-meta"><span>01 / TEAM PRESENTATION</span><span>WEB REDESIGN</span></div><h3>{designWork[0].name}</h3><p>{designWork[0].description}</p><a className="mudlily-preview" href={designWork[0].href} target="_blank" rel="noreferrer" aria-label="Open MudLily Clay Studio website redesign presentation"><span className="mudlily-topline">MUDLILY <i>CLAY STUDIO</i></span><span className="mudlily-art" aria-hidden="true"><i /></span><span className="mudlily-preview-copy"><b>made slowly,<br />meant to stay.</b><small>Clay objects for everyday rituals</small></span><span className="mudlily-stamp">FORM / FUNCTION / FEELING</span></a><a className="case-link" href={designWork[0].href} target="_blank" rel="noreferrer">Explore case study <span aria-hidden="true">↗</span></a></article>
          <article className="case-study case-study--advoc8"><div className="case-study-meta"><span>02 / PRODUCT DESIGN</span><span>HEALTHLINK WINNER</span></div><h3>{designWork[1].name}</h3><p>{designWork[1].description}</p><a className="advoc8-shot" href={designWork[1].href} target="_blank" rel="noreferrer"><Image src="/images/advoc8-dashboard.png" alt="Authentic Advoc8 sample dashboard interface, showing its navigation, setup reminder, and empty record state." fill sizes="(max-width: 760px) 100vw, 45vw" unoptimized loading="eager" /><span>OPEN SAMPLE DEMO ↗</span></a><a className="case-link" href={designWork[1].href} target="_blank" rel="noreferrer">Explore case study <span aria-hidden="true">↗</span></a></article>
        </div>
      </div>
    </section>

    <section className="section game-section" id="playground">
      <div className="content-width game-layout"><div className="game-intro"><span className="retro-label">THE SMALL SIDE QUEST</span><h2>Star Collector</h2><p>A very optional twenty-second pixel detour. Catch a few stars, then get back to the good stuff.</p><span className="game-disclaimer">No scoreboards. Just a tiny break.</span></div><StarCollector /></div>
    </section>

    <section className="contact-ribbon" id="contact"><div className="content-width contact-ribbon-inner"><div><span className="retro-label">HAVE A GOOD ONE IN MIND?</span><h2>Let&apos;s make something matter.</h2></div><a className="action-button action-button--yellow" href={siteLinks.email}>Say hello <span aria-hidden="true">↗</span></a></div></section>
  </PageFrame>;
}
