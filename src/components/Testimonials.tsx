import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Container } from "./ui/Container"
import { SectionTitle } from "./ui/SectionTitle"
import { testimonials } from "../data/content"
import { useReveal } from "../hooks/useReveal"

export function Testimonials() {
  const ref = useReveal<HTMLElement>()
  const [active, setActive] = useState(0)
  const current = testimonials[active]
  const total = testimonials.length

  const prev = () => setActive((i) => (i - 1 + total) % total)
  const next = () => setActive((i) => (i + 1) % total)

  return (
    <section
      id="depoimentos"
      ref={ref}
      className="bg-gradient-to-b from-neutral/40 to-neutral/20 py-24 md:py-32 lg:py-40"
      aria-labelledby="depoimentos-title"
    >
      <Container>
        <div className="reveal mb-12 md:mb-16">
          <SectionTitle
            title="O que nossos clientes dizem"
            align="center"
            className="mx-auto"
            titleId="depoimentos-title"
          />
        </div>

        <div className="reveal reveal-delay-2 relative mx-auto max-w-5xl">
          <div className="rounded-[24px] border border-border/80 bg-white/70 px-6 py-10 shadow-[0_15px_40px_rgba(0,0,0,0.06)] backdrop-blur-sm sm:px-10 md:px-14 md:py-14">
            <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-12">
              <img
                src={current.image}
                alt=""
                className="size-24 shrink-0 rounded-full object-cover ring-4 ring-neutral md:size-28"
                loading="lazy"
              />

              <figure className="flex-1 text-center md:text-left">
                <blockquote className="font-display text-[clamp(1.35rem,1.1rem+0.9vw,1.85rem)] font-normal leading-[1.45] tracking-[-0.015em] text-primary">
                  “{current.quote}”
                </blockquote>
                <figcaption className="mt-6 flex flex-col items-center gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-[15px] font-medium tracking-[0.04em] text-dark">
                      {current.name}
                    </p>
                    <p className="mt-1 text-small text-dark/55">{current.role}</p>
                  </div>
                  <div className="flex gap-1" aria-label={`${current.rating} de 5 estrelas`}>
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-accent text-accent"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    ))}
                  </div>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-white/80 text-primary transition-all duration-300 hover:scale-105 hover:border-accent"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="size-5" strokeWidth={1.5} />
            </button>
            <p className="text-small tracking-[0.12em] text-dark/45">
              {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={next}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-white/80 text-primary transition-all duration-300 hover:scale-105 hover:border-accent"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="size-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
