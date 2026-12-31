import { PageFrame } from '@/components/PageFrame';
import { PixelCompanion } from '@/components/companion/PixelCompanion';

export default function HomePage() {
  return <PageFrame accent="pink">
    <main className="home-main">
      <section className="home-intro" aria-labelledby="hero-title">
        <span className="intro-overline">A LITTLE CORNER OF THE INTERNET</span>
        <h1 id="hero-title">hi, i&apos;m <span>urvi.</span></h1>
        <p>Building at the intersection of <b>design, data <i>&amp;</i> technology.</b></p>
        <span className="hero-school">Data Science @ UC San Diego</span>
      </section>
      <PixelCompanion />
      <p className="companion-note">Click my pocket pal, or wander through the inventory above.</p>
    </main>
  </PageFrame>;
}
