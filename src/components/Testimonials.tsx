import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Container } from "./ui/Container"
import { SectionTitle } from "./ui/SectionTitle"
import { testimonials } from "../data/content"
import { useReveal } from "../hooks/useReveal"

const PREVIEW_LENGTH = 140
const PER_PAGE = 4
const PAGE_COUNT = Math.ceil(testimonials.length / PER_PAGE)

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

function getPageItems(page: number) {
  const start = page * PER_PAGE
  return Array.from({ length: PER_PAGE }, (_, i) => {
    const index = (start + i) % testimonials.length
    return { item: testimonials[index], key: `${page}-${index}-${i}` }
  })
}

function ReviewCard({ item }: { item: (typeof testimonials)[number] }) {
  const [expanded, setExpanded] = useState(false)
  const needsTruncate = item.quote.length > PREVIEW_LENGTH
  const text =
    !needsTruncate || expanded
      ? item.quote
      : `${item.quote.slice(0, PREVIEW_LENGTH).trimEnd()}…`

  return (
    <article className="flex h-full min-w-0 flex-col">
      <div className="flex h-full flex-col items-center rounded-[20px] border border-border/80 bg-white/70 px-5 py-6 text-center shadow-[0_15px_40px_rgba(0,0,0,0.04)] sm:items-start sm:px-6 sm:py-7 sm:text-left">
        <div className="flex gap-1" aria-label="5 de 5 estrelas">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="size-3.5 fill-accent text-accent"
              strokeWidth={0}
              aria-hidden
            />
          ))}
        </div>

        <blockquote className="mt-4 flex-1 text-[0.9rem] font-normal leading-relaxed tracking-normal text-dark/75 sm:text-[0.95rem] md:text-[1.05rem]">
          “{text}”
          {needsTruncate && (
            <>
              {" "}
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="text-[0.85rem] font-medium text-accent transition-colors hover:text-primary"
              >
                {expanded ? "Ver menos" : "Leia mais"}
              </button>
            </>
          )}
        </blockquote>

        <footer className="mt-6 flex w-full items-center justify-center gap-3 border-t border-border/70 pt-5 sm:justify-start">
          <div className="relative shrink-0">
            <span
              className="flex size-10 items-center justify-center rounded-full font-sans text-[14px] font-medium text-neutral-light"
              style={{ backgroundColor: item.avatarColor }}
              aria-hidden
            >
              {item.initial}
            </span>
            <span className="absolute -right-0.5 -bottom-0.5 flex size-[18px] items-center justify-center rounded-full border border-border bg-neutral-light">
              <GoogleIcon className="size-2.5" />
            </span>
          </div>
          <div className="min-w-0 text-left">
            <cite className="block truncate font-sans text-[14px] font-medium not-italic text-primary">
              {item.name}
            </cite>
            <p className="mt-0.5 text-[12px] tracking-[0.04em] text-dark/45">
              Google · {item.timeAgo}
            </p>
          </div>
        </footer>
      </div>
    </article>
  )
}

export function Testimonials() {
  const ref = useReveal<HTMLElement>()
  const [page, setPage] = useState(0)
  const visible = getPageItems(page)

  const goTo = (next: number) => {
    setPage(((next % PAGE_COUNT) + PAGE_COUNT) % PAGE_COUNT)
  }

  return (
    <section
      id="depoimentos"
      ref={ref}
      className="section bg-gradient-to-b from-transparent via-neutral/25 to-transparent"
      aria-labelledby="depoimentos-title"
    >
      <Container>
        <div className="section-head reveal">
          <SectionTitle
            title="Depoimentos"
            description="O que nossos clientes dizem sobre a Line no Google."
            align="center"
            className="mx-auto"
            titleId="depoimentos-title"
          />
        </div>

        <div className="reveal reveal-delay-2">
          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
            role="list"
          >
            {visible.map(({ item, key }) => (
              <div key={key} role="listitem" className="min-w-0">
                <ReviewCard item={item} />
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => goTo(page - 1)}
              className="flex size-9 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-neutral-light sm:size-10"
              aria-label="Página anterior"
            >
              <ChevronLeft className="size-4" strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: PAGE_COUNT }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Ir para página ${i + 1}`}
                  aria-current={page === i}
                  onClick={() => goTo(i)}
                  className={[
                    "h-1.5 rounded-full transition-all duration-300",
                    page === i
                      ? "w-6 bg-accent"
                      : "w-1.5 bg-border hover:bg-primary/30",
                  ].join(" ")}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(page + 1)}
              className="flex size-9 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-neutral-light sm:size-10"
              aria-label="Próxima página"
            >
              <ChevronRight className="size-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
