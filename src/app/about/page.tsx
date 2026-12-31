import { PageFrame } from '@/components/PageFrame';

export default function AboutPage() {
  return <PageFrame accent="pink"><section className="inner-page"><div className="content-width">
    <header className="page-intro"><span className="retro-label">PLAYER PROFILE · ABOUT</span><h1>A little about me</h1><p>I’m Urvi, a student at UC San Diego who likes building useful things where data, software, and human experience meet.</p></header>
    <div className="about-grid"><article className="paper-panel"><h2>Curious by default</h2><p>I study Data Science and Cognitive Science, with a machine learning minor. I enjoy turning an open-ended question into something people can explore: a sturdy data pipeline, a clear interface, or a product prototype that makes a complicated conversation easier.</p><p>Outside of project work, I’ve helped connect high school students with mentors through EDGE and led hands-on workshops in web development and AI prompting.</p><p>I’m looking for Summer 2027 internship opportunities where I can keep learning while contributing to real products and teams.</p></article><aside className="paper-panel"><span className="retro-label">CURRENT SAVE FILE</span><h2>Urvi Vasishtha</h2><ul className="fact-list"><li><span>HOME BASE</span><strong>UC San Diego</strong></li><li><span>STUDYING</span><strong>Data Science</strong></li><li><span>ALSO INTO</span><strong>Cognitive Science · ML</strong></li><li><span>OPEN TO</span><strong>Summer 2027 internships</strong></li></ul></aside></div>
  </div></section></PageFrame>;
}
