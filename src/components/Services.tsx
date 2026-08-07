import {
  CookingPot,
  Shirt,
  BedDouble,
  Monitor,
  Bath,
  Sofa,
  Table,
  DoorOpen,
  Wine,
  Tv,
  UtensilsCrossed,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react"
import { Container } from "./ui/Container"
import { SectionTitle } from "./ui/SectionTitle"
import { environments } from "../data/content"
import { useReveal } from "../hooks/useReveal"

const iconMap: Record<(typeof environments)[number]["icon"], LucideIcon> = {
  CookingPot,
  Shirt,
  BedDouble,
  Monitor,
  Bath,
  Sofa,
  Table,
  DoorOpen,
  Wine,
  Tv,
  UtensilsCrossed,
  LayoutGrid,
}

export function Services() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="ambientes"
      ref={ref}
      className="section bg-gradient-to-b from-transparent via-neutral/25 to-transparent"
      aria-labelledby="ambientes-title"
    >
      <Container>
        <div className="section-head reveal">
          <SectionTitle
            title="Nossos Ambientes"
            description="Soluções sob medida para cada canto da sua casa."
            align="center"
            className="mx-auto"
            titleId="ambientes-title"
          />
        </div>

        <ul className="reveal reveal-delay-2 mx-auto grid grid-cols-3 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 md:grid-cols-4 lg:grid-cols-6 lg:gap-y-12">
          {environments.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <li key={item.title}>
                <div className="group flex flex-col items-center gap-3 text-center sm:gap-4">
                  <span className="flex size-14 items-center justify-center rounded-full border border-border bg-neutral-light text-accent transition-colors duration-300 group-hover:border-accent/50 group-hover:bg-primary group-hover:text-neutral-light sm:size-16 lg:size-[4.5rem]">
                    <Icon
                      className="size-6 sm:size-7 lg:size-8"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </span>
                  <h3 className="font-sans text-[0.8125rem] font-medium tracking-[0.02em] text-primary sm:text-[0.9375rem]">
                    {item.title}
                  </h3>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
