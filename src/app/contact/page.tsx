import { PageFrame } from '@/components/PageFrame';
import { siteLinks } from '@/content/site';

export default function ContactPage() {
  return <PageFrame accent="peach"><section className="inner-page"><div className="content-width">
    <header className="page-intro"><span className="retro-label">OPEN CHANNEL · CONTACT</span><h1>Have a good one in mind?</h1><p>I’m open to conversations about Summer 2027 internships, thoughtful software, data work, and community projects.</p></header>
    <div className="contact-options"><a className="contact-card" href={siteLinks.email}><strong>Email</strong><span>uvasishtha@ucsd.edu ↗</span></a><a className="contact-card" href={siteLinks.linkedIn} target="_blank" rel="noreferrer"><strong>LinkedIn</strong><span>Connect with me ↗</span></a><a className="contact-card" href={siteLinks.github} target="_blank" rel="noreferrer"><strong>GitHub</strong><span>Browse my projects ↗</span></a></div>
  </div></section></PageFrame>;
}
