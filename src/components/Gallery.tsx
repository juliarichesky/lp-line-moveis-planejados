import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react"
import { Container } from "./ui/Container"
import { projects, contact } from "../data/content"

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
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
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px", threshold: 0.05 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    if (prefersReduced) return

    const id = window.setInterval(next, 6000)
    return () => window.clearInterval(id)
  }, [inView, next])

  const visibleIndexes = [active, (active + 1) % total, (active - 1 + total) % total]

  return (
    <section
      id="projetos"
      ref={sectionRef}
      className="relative flex min-h-[85svh] items-center overflow-hidden lg:min-h-svh lg:items-end"
      aria-labelledby="projetos-title"
    >
      {projects.map((item, index) => {
        if (!visibleIndexes.includes(index)) return null
        const isActive = index === active
        return (
          <div
            key={item.title}
            className={[
              "absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isActive
                ? "z-0 opacity-100"
                : "pointer-events-none z-0 opacity-0",
            ].join(" ")}
            aria-hidden={!isActive}
          >
            <img
              src={item.image}
              alt=""
              className="size-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={isActive && index === 0 ? "high" : "low"}
              sizes="100vw"
            />
          </div>
        )
      })}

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
        className="btn-motion absolute top-1/2 left-3 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-light/30 bg-black/20 text-neutral-light backdrop-blur-sm hover:border-neutral-light/60 hover:bg-neutral-light hover:text-primary sm:left-6 sm:size-10 md:left-8 lg:left-10"
        aria-label="Projeto anterior"
      >
        <ChevronLeft className="size-4" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        onClick={next}
        className="btn-motion absolute top-1/2 right-3 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-light/30 bg-black/20 text-neutral-light backdrop-blur-sm hover:border-neutral-light/60 hover:bg-neutral-light hover:text-primary sm:right-6 sm:size-10 md:right-8 lg:right-10"
        aria-label="Próximo projeto"
      >
        <ChevronRight className="size-4" strokeWidth={1.5} />
      </button>

      <Container className="relative z-10 w-full px-4 pb-16 pt-24 sm:pb-16 md:pb-20 lg:pb-24 lg:pt-32">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 id="projetos-title" className="text-section text-neutral-light">
              Projetos em Destaque
            </h2>
            <p className="mt-5 text-[12px] tracking-[0.16em] text-accent uppercase md:mt-6">
              {project.category}
              <span className="mx-2 text-neutral-light/35" aria-hidden>
                ·
              </span>
              {project.location}
            </p>
            <h3 className="mt-3 font-display text-[clamp(1.75rem,1.3rem+1.2vw,2.75rem)] font-normal tracking-[-0.02em] text-neutral-light">
              {project.title}
            </h3>
            <p className="mx-auto mt-4 max-w-lg text-[1.05rem] leading-relaxed text-neutral-light/75 lg:mx-0">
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

          <div className="flex flex-col items-center gap-4 lg:items-end lg:gap-5">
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
                    "h-1.5 rounded-full transition-all duration-300",
                    active === index
                      ? "w-10 bg-accent"
                      : "w-5 bg-neutral-light/30 hover:bg-neutral-light/55",
                  ].join(" ")}
                />
              ))}
            </div>
            <p className="text-small tracking-[0.14em] text-neutral-light/45">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
