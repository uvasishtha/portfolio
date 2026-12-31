import Image from 'next/image';
import { SiteHeader } from '@/components/SiteHeader';
import { PixelButton } from '@/components/PixelButton';
import { WorkshopCanvas } from '@/components/WorkshopCanvas';
import { projects, socialLinks } from '@/content/site';

export default function HomePage() {
  return <main>
    <SiteHeader />
    <section className="hero-stage" aria-labelledby="hero-title" id="workshop">
      <div className="hero-titleboard" id="about">
        <div className="hero-overline"><span>✿</span> A LITTLE PLACE TO MAKE THINGS <span>✿</span></div>
        <h1 id="hero-title">hi, i&apos;m <span>urvi!</span></h1>
        <p className="hero-subtitle">I build things with <em>data</em>, <em>code</em> &amp; <em>creativity.</em></p>
        <div className="hero-meta"><span><i className="meta-dot" /> UC San Diego · Data Science + Cognitive Science (ML)</span><span>Seeking Summer 2027 <b>✦</b> Class of &apos;29</span></div>
      </div>
      <div className="scene-wrap">
        <div className="scene-label scene-label--top"><span>URVI&apos;S WORKSHOP</span><span>DAY 001 · SAN DIEGO</span></div>
        <div className="scene-frame">
          <Image src="/images/workshop-scene.png" alt="" aria-hidden="true" fill priority sizes="(max-width: 760px) 96vw, 84vw" className="scene-image" />
          <WorkshopCanvas />
        </div>
        <div className="scene-label scene-label--bottom"><span>DATA · DESIGN · LITTLE IDEAS</span><span>✦ <b>THE PIXELS ARE LISTENING</b></span></div>
      </div>
      <div className="artwork-instructions"><span className="instruction-chip"><i>↔</i> WANDER YOUR CURSOR THROUGH THE SCENE</span><span className="instruction-chip instruction-chip--yellow"><i>✦</i> CLICK TO BURST &amp; REBUILD</span></div>
      <a className="scroll-hint" href="#engineering"><span className="scroll-icon">↓</span> PROJECTS ARE DOWN THE HALL</a>
    </section>

    <section className="intro-strip" id="about">
      <span className="strip-icon" aria-hidden="true">✿</span>
      <p>Somewhere between a tidy dataset and a tiny detail in an interface, <strong>there&apos;s a good question.</strong> I like finding it.</p>
      <a href="https://github.com/uvasishtha" target="_blank" rel="noreferrer">A bit more about me <span aria-hidden="true">↗</span></a>
    </section>

    <section className="work-section" id="engineering">
      <div className="section-heading"><div><span className="section-kicker">THINGS I&apos;VE BEEN MAKING</span><h2>A few things from the bench<span>.</span></h2></div><span className="heading-doodle" aria-hidden="true">✳</span></div>
      <div className="project-grid">{projects.map((project, index) => <a className={`project-card project-card--${project.color}`} href={project.href} key={project.name} target="_blank" rel="noreferrer">
        <span className="project-number">0{index + 1} <span>↗</span></span>
        <span className="project-kind">{project.kind}</span><h3>{project.name}</h3><p>{project.description}</p>
        <span className="project-open">PEEK INSIDE <b>↗</b></span>
      </a>)}</div>
    </section>

    <section className="proof-strip" id="experience"><span>ALONG THE WAY</span><div><strong>nOps</strong><i>·</i><strong>Grace Hopper Scholar &apos;26</strong><i>·</i><strong>2× Hackathon Winner</strong></div><a href="https://github.com/uvasishtha" target="_blank" rel="noreferrer">GitHub profile ↗</a></section>
    <section className="contact-band" id="contact"><div><span className="section-kicker">GOT A GOOD QUESTION?</span><h2>Let&apos;s make something <em>matter.</em></h2></div><PixelButton href="mailto:uvasishtha@ucsd.edu" variant="yellow">Write me a note ↗</PixelButton></section>
    <footer className="site-footer" id="design"><span>Made with care in San Diego <b aria-hidden="true">✳</b></span><div>{socialLinks.map(link => <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined}>{link.label} ↗</a>)}</div><span>© 2026 Urvi Vasishtha</span></footer>
  </main>;
}
