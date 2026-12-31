import { PageFrame } from '@/components/PageFrame';
import { PixelCompanion } from '@/components/companion/PixelCompanion';

export default function HomePage() {
  return <PageFrame accent="pink">
    <main className="home-main">
      <section className="home-intro" aria-labelledby="hero-title">
        <span className="intro-overline">UX ROOTS · ENGINEERING CURIOSITY</span>
        <h1 id="hero-title">hi, i&apos;m <span>urvi.</span></h1>
        <p>Design-minded, engineering-curious. <b>Making useful things for people.</b></p>
        <span className="hero-school">Data Science @ HDSI, UC San Diego</span>
      </section>
      <PixelCompanion />
      <p className="companion-note">Click or drag my little courier; hover the inventory to see their reactions.</p>
    </main>
  </PageFrame>;
}
