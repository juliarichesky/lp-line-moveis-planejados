import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Stats } from "./components/Stats"
import { Services } from "./components/Services"
import { Timeline } from "./components/Timeline"
import { Gallery } from "./components/Gallery"
import { Instagram } from "./components/Instagram"
import { Testimonials } from "./components/Testimonials"
import { FAQ } from "./components/FAQ"
import { Contact } from "./components/Contact"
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
        <Stats />
        <Services />
        <Timeline />
        <Gallery />
        <Instagram />
        <Testimonials />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
