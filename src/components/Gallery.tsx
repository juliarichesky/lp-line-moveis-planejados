import { useEffect, useState, useCallback } from "react"
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react"
import { Container } from "./ui/Container"
import { projects, contact } from "../data/content"

export function Gallery() {
  const [active, setActive] = useState(0)
  const total = projects.length
  const project = projects[active]

  const prev = useCallback(
    () => setActive((i) => (i - 1 + total) % total),
    [total],
  )
  const next = useCallback(
    () => setActive((i) => (i + 1) % total),
    [total],
  )

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    if (prefersReduced) return

    const id = window.setInterval(next, 6000)
    return () => window.clearInterval(id)
  }, [next])

  return (
    <section
      id="projetos"
      className="relative flex min-h-svh items-end overflow-hidden"
      aria-labelledby="projetos-title"
    >
      {projects.map((item, index) => (
        <div
          key={item.title}
          className={[
            "absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
            index === active
              ? "z-0 opacity-100 scale-100"
              : "pointer-events-none z-0 opacity-0 scale-[1.03]",
          ].join(" ")}
          aria-hidden={index !== active}
        >
          <img
            src={item.image}
            alt=""
            className="size-full object-cover"
            loading={index === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(105deg, rgba(15, 22, 32, 0.88) 0%, rgba(20, 30, 42, 0.55) 38%, rgba(26, 35, 46, 0.2) 65%, transparent 82%)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(15, 22, 32, 0.35) 0%, transparent 35%, rgba(15, 22, 32, 0.75) 100%)",
        }}
        aria-hidden
      />

      <button
        type="button"
        onClick={prev}
        className="btn-motion absolute top-1/2 left-4 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-light/30 bg-black/20 text-neutral-light backdrop-blur-sm hover:border-neutral-light/60 hover:bg-neutral-light hover:text-primary sm:left-6 md:left-8 lg:left-10"
        aria-label="Projeto anterior"
      >
        <ChevronLeft className="size-5" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        onClick={next}
        className="btn-motion absolute top-1/2 right-4 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-light/30 bg-black/20 text-neutral-light backdrop-blur-sm hover:border-neutral-light/60 hover:bg-neutral-light hover:text-primary sm:right-6 md:right-8 lg:right-10"
        aria-label="Próximo projeto"
      >
        <ChevronRight className="size-5" strokeWidth={1.5} />
      </button>

      <Container className="relative z-10 w-full pb-14 pt-32 sm:pb-16 md:pb-20 lg:pb-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="projetos-title"
              className="font-display text-[clamp(1.5rem,1.1rem+1vw,2rem)] font-normal tracking-[-0.015em] text-neutral-light/70"
            >
              Projetos em Destaque
            </h2>
            <p className="mt-6 text-[12px] tracking-[0.16em] text-accent uppercase">
              {project.category}
              <span className="mx-2 text-neutral-light/35" aria-hidden>
                ·
              </span>
              {project.location}
            </p>
            <h3 className="mt-3 font-display text-[clamp(2rem,1.4rem+2vw,3.5rem)] font-normal tracking-[-0.02em] text-neutral-light">
              {project.title}
            </h3>
            <p className="mt-4 max-w-lg text-[1.05rem] leading-relaxed text-neutral-light/75">
              {project.description}
            </p>

            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-motion mt-8 inline-flex items-center gap-2 rounded-full border border-neutral-light/40 bg-transparent px-7 py-3.5 text-[15px] font-medium tracking-[0.04em] text-neutral-light hover:bg-neutral-light hover:text-primary"
            >
              Quero um projeto assim
              <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden />
            </a>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <div
              className="flex gap-2.5"
              role="tablist"
              aria-label="Selecionar projeto"
            >
              {projects.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  aria-label={item.title}
                  onClick={() => setActive(index)}
                  className={[
                    "h-1.5 rounded-full transition-all duration-400",
                    active === index
                      ? "w-10 bg-accent"
                      : "w-5 bg-neutral-light/30 hover:bg-neutral-light/55",
                  ].join(" ")}
                />
              ))}
            </div>
            <p className="text-small tracking-[0.14em] text-neutral-light/45">
              {String(active + 1).padStart(2, "0")} —{" "}
              {String(total).padStart(2, "0")}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
