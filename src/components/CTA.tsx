import { ArrowRight } from "lucide-react"
import { Container } from "./ui/Container"
import { contact, siteImages } from "../data/content"
import { useReveal } from "../hooks/useReveal"

export function CTA() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="orcamento"
      ref={ref}
      className="section-band relative overflow-hidden"
      aria-labelledby="cta-title"
    >
      <div className="absolute inset-0">
        <img
          src={siteImages.cta}
          alt=""
          className="size-full object-cover"
          loading="lazy"
          decoding="async"
          sizes="100vw"
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(15, 22, 32, 0.94) 0%, rgba(26, 43, 60, 0.85) 42%, rgba(26, 43, 60, 0.55) 70%, rgba(26, 43, 60, 0.4) 100%)",
          }}
          aria-hidden
        />
      </div>

      <Container className="relative z-10">
        <div className="reveal flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:justify-between md:gap-12 md:text-left">
          <div className="max-w-xl">
            <h2
              id="cta-title"
              className="text-section text-neutral-light"
            >
              Vamos transformar
              <br />
              seu espaço?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-neutral-light/70 sm:text-[1.05rem] md:mx-0">
              Solicite um orçamento e dê o primeiro passo para o seu projeto
              dos sonhos.
            </p>
          </div>

          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-motion inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-accent px-8 py-4 text-[15px] font-medium tracking-[0.04em] text-neutral-light hover:bg-[#a67a56]"
          >
            Solicitar orçamento
            <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
          </a>
        </div>
      </Container>
    </section>
  )
}
