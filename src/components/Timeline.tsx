import {
  MessageCircle,
  PenTool,
  Hammer,
  PackageCheck,
  type LucideIcon,
} from "lucide-react"
import { Container } from "./ui/Container"
import { SectionTitle } from "./ui/SectionTitle"
import { timeline } from "../data/content"
import { useReveal } from "../hooks/useReveal"

const iconMap: Record<string, LucideIcon> = {
  MessageCircle,
  PenTool,
  Hammer,
  PackageCheck,
}

export function Timeline() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="processo"
      ref={ref}
      className="py-24 md:py-32 lg:py-40"
      aria-labelledby="processo-title"
    >
      <Container>
        <div className="reveal mb-14 md:mb-20">
          <SectionTitle
            title="Nosso processo"
            description="Da fase de início ao fim, garantindo uma experiência tranquila e eficiente."
            align="center"
            className="mx-auto"
            titleId="processo-title"
          />
        </div>

        <ol className="reveal reveal-delay-2 relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            className="pointer-events-none absolute top-[2.15rem] right-[12%] left-[12%] hidden h-px bg-border lg:block"
            aria-hidden
          />

          {timeline.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <li key={item.step} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 mb-6 flex size-[4.25rem] items-center justify-center rounded-full border border-border bg-neutral-light text-primary shadow-[0_15px_40px_rgba(0,0,0,0.04)]">
                  {Icon && (
                    <Icon className="icon-hover size-6 text-accent" strokeWidth={1.5} aria-hidden />
                  )}
                </span>
                <p className="text-[12px] font-medium tracking-[0.2em] text-accent uppercase">
                  {item.step}
                </p>
                <h3 className="mt-2 font-display text-subtitle text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[240px] text-small text-dark/65">
                  {item.description}
                </p>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
