import { PageIndex } from '@/components/PageIndex';
import { PageIllustration } from '@/components/PageIllustration';
import { PageFrame } from '@/components/PageFrame';
import { siteLinks } from '@/content/site';

const sections = [{ id: 'email', label: 'Email' }, { id: 'elsewhere', label: 'Links & résumé' }];

export default function ContactPage() {
  return <PageFrame accent="lavender"><main className="inner-page inner-page--contact"><div className="content-width">
    <header className="page-intro page-intro--folio"><span className="page-kicker">POST OFFICE · 05 / 06</span><h1>Have a good one in mind?</h1><p>I&apos;m open to conversations about Summer 2027 internships, thoughtful software, data work, and community projects.</p><PageIllustration page="contact" /></header>
    <PageIndex items={sections} label="Contact options" />
    <div className="contact-room">
      <article id="email" className="contact-letter"><div className="contact-letter__stamp"><span>UV</span><i>✦</i></div><span className="contact-letter__to">A NOTE TO URVI</span><h2>Let&apos;s start with<br /><em>a hello.</em></h2><p>Have a project, question, or idea you&apos;d like to talk through? Email is the easiest way to reach me.</p><a className="contact-send" href={siteLinks.email}><span>WRITE AN EMAIL</span><b>uvasishtha@ucsd.edu</b><i aria-hidden="true">↗</i></a><span className="contact-letter__postmark">SAN DIEGO<br />CALIFORNIA</span></article>
      <div id="elsewhere" className="contact-elsewhere"><div className="contact-elsewhere__heading"><span>OTHER PORTALS</span><b>3 OPEN</b></div><a className="contact-portal contact-portal--linkedin" href={siteLinks.linkedIn} target="_blank" rel="noreferrer"><span className="portal-icon" aria-hidden="true">in</span><span><b>LinkedIn</b><small>Connect &amp; keep in touch</small></span><i aria-hidden="true">↗</i></a><a className="contact-portal contact-portal--github" href={siteLinks.github} target="_blank" rel="noreferrer"><span className="portal-icon" aria-hidden="true">&lt;/&gt;</span><span><b>GitHub</b><small>Browse the workshop builds</small></span><i aria-hidden="true">↗</i></a><a className="contact-portal contact-portal--resume" href={siteLinks.resume} target="_blank" rel="noreferrer"><span className="portal-icon" aria-hidden="true">▤</span><span><b>Résumé</b><small>Open my professional overview</small></span><i aria-hidden="true">↗</i></a><div className="contact-note"><span className="online-led" aria-hidden="true" /><span>BASED IN SAN DIEGO<br /><b>Usually near a computer or a golf course.</b></span></div></div>
    </div>
  </div></main></PageFrame>;
}
