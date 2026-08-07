import {
  MessageCircle,
  PenTool,
  Hammer,
  PackageCheck,
  type LucideIcon,
} from "lucide-react"
import { Container } from "./ui/Container"
import { Card } from "./ui/Card"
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
      className="section"
      aria-labelledby="processo-title"
    >
      <Container>
        <div className="section-head reveal">
          <SectionTitle
            title="Como funciona"
            description="Da primeira conversa ao ambiente pronto, com cuidado em cada etapa."
            align="center"
            className="mx-auto"
            titleId="processo-title"
          />
        </div>

        <ol className="reveal reveal-delay-2 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {timeline.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <li key={item.step}>
                <Card className="flex h-full flex-col items-center gap-5 bg-white/70 p-7 text-center md:p-8 sm:items-start sm:text-left">
                  <div className="flex w-full items-center justify-center gap-3 sm:justify-between">
                    {Icon && (
                      <Icon
                        className="icon-hover size-6 text-accent"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    )}
                    <span className="text-[12px] font-medium tracking-[0.2em] text-accent uppercase">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-subtitle text-primary">{item.title}</h3>
                  <p className="text-small text-dark/65">{item.description}</p>
                </Card>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
