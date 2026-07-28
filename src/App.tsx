import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Services } from "./components/Services"
import { Gallery } from "./components/Gallery"
import { Timeline } from "./components/Timeline"
import { Testimonials } from "./components/Testimonials"
import { Stats } from "./components/Stats"
import { CTA } from "./components/CTA"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-[15px] focus:text-neutral-light"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Timeline />
        <Testimonials />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
