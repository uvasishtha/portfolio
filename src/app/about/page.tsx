import { PageIndex } from '@/components/PageIndex';
import { PageIllustration } from '@/components/PageIllustration';
import { PageFrame } from '@/components/PageFrame';
import { PixelGolfer } from '@/components/PixelGolfer';
import { siteLinks } from '@/content/site';

const sections = [
  { id: 'profile', label: 'Profile' }, { id: 'path', label: 'My path' },
  { id: 'interests', label: 'Interests' }, { id: 'education', label: 'Education' }
];

const strengths = [
  ['01', 'Experience design', 'Start with the people using it.'],
  ['02', 'Frontend engineering', 'Turn a clear idea into a real interface.'],
  ['03', 'Data & machine learning', 'Look for signal, context, and useful patterns.']
];

export default function AboutPage() {
  return <PageFrame accent="pink"><main className="inner-page inner-page--about"><div className="content-width">
    <header className="page-intro page-intro--folio"><span className="page-kicker">PLAYER FILE · 01 / 06</span><h1>Hi, I&apos;m Urvi.</h1><p>A UX curious mind who kept following the questions into more of technology.</p><PageIllustration page="about" /></header>
    <PageIndex items={sections} label="About sections" />
    <div className="profile-workbench" id="profile">
      <aside className="profile-card" aria-label="Urvi Vasishtha profile card">
        <div className="profile-card__top"><span>PLAYER PROFILE</span><b>UCSD · 2026</b></div>
        <div className="profile-portrait" role="img" aria-label="A code-drawn pixel portrait of Urvi, an Indian girl in a pink shirt holding a golf club on a green."><span className="portrait-sun" /><span className="portrait-course" /><span className="portrait-hill" /><span className="portrait-flag"><i /></span><span className="portrait-ball" /><span className="portrait-character"><PixelGolfer /></span></div>
        <div className="profile-card__name"><span>PLAYER ONE</span><h2>Urvi Vasishtha</h2><p>She / Her · San Diego, CA</p></div>
        <div className="profile-card__school"><i aria-hidden="true" /> Halıcıoğlu Data Science Institute<br /><b>University of California, San Diego</b></div>
        <a className="profile-email" href={siteLinks.email}>uvasishtha@ucsd.edu <span aria-hidden="true">↗</span></a>
        <div className="profile-card__seal"><span>ADAPTIVE</span><b>UX → CODE → DATA</b></div>
      </aside>

      <div className="profile-story">
        <article className="profile-story__lead"><span className="story-index">THE SHORT VERSION <b>01</b></span><h2>I started by asking how a product <em>should feel.</em></h2><p>Freshman year, I got curious about UX: why some screens feel immediately clear, and how small choices can make a product easier to use.</p><p>That curiosity never stayed in one lane for long.</p></article>
        <div id="path" className="path-map" aria-label="My path across technology">{strengths.map(([number, title, detail]) => <article className="path-node" key={number}><span>{number}</span><div><h3>{title}</h3><p>{detail}</p></div><i aria-hidden="true">✦</i></article>)}</div>
        <article className="profile-story__chapter"><span className="story-index">THE WIDER VIEW <b>02</b></span><h2>More hats, more ways to help.</h2><p>As I took on more roles and got hands-on with more of the tech stack, I became interested in the systems behind the screen too. I moved from UX into frontend, engineering, data, and product work. That range helps me adapt to what a project needs, from understanding a user problem to working through the technical details.</p><p>I&apos;ve designed in Figma, helped bring the MudLily Clay Studio redesign from concept to a live website, shipped production engineering work at nOps, and led EDGE at UC San Diego.</p></article>
        <aside id="interests" className="profile-hobby"><span className="golf-mark" aria-hidden="true" /><div><span className="story-index">OFF THE CLOCK <b>03</b></span><h2>Golf keeps me grounded.</h2><p>I love golf, served as varsity team captain, and volunteered with First Tee. It&apos;s a fun way for me to strengthen my focus and mental game.</p></div><span className="profile-hobby__stamp">FAIRWAY<br />FOCUS</span></aside>
        <section id="education" className="profile-facts"><div><span>STUDYING</span><b>B.S. Data Science</b></div><div><span>MINOR</span><b>Cognitive Science</b></div><div><span>FOCUS</span><b>Machine Learning</b></div></section>
      </div>
    </div>
  </div></main></PageFrame>;
}
