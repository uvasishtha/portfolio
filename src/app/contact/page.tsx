import { PageFrame } from '@/components/PageFrame';
import { siteLinks } from '@/content/site';

export default function ContactPage() {
  return <PageFrame accent="peach"><main className="inner-page"><div className="content-width">
    <header className="page-intro"><span className="page-kicker">CONTACT</span><h1>Have a good one in mind?</h1><p>I’m open to conversations about Summer 2027 internships, thoughtful software, data work, and community projects.</p></header>
    <div className="contact-options"><a href={siteLinks.email}>Email <span>uvasishtha@ucsd.edu ↗</span></a><a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">LinkedIn <span>Connect with me ↗</span></a><a href={siteLinks.github} target="_blank" rel="noreferrer">GitHub <span>Browse my projects ↗</span></a></div>
  </div></main></PageFrame>;
}
