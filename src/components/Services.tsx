import {
  CookingPot,
  Shirt,
  BedDouble,
  Monitor,
  Bath,
  Sofa,
  Table,
  DoorOpen,
  BookOpen,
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
  BookOpen,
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
      className="bg-gradient-to-b from-transparent via-neutral/25 to-transparent py-24 md:py-32 lg:py-40"
      aria-labelledby="ambientes-title"
    >
      <Container>
        <div className="reveal mb-12 md:mb-16">
          <SectionTitle
            title="Nossos Ambientes"
            description="Soluções sob medida para cada canto da sua casa."
            align="center"
            className="mx-auto"
            titleId="ambientes-title"
          />
        </div>

        <ul className="reveal reveal-delay-2 mx-auto grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-y-12">
          {environments.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <li key={item.title}>
                <a
                  href="#contato"
                  className="group flex flex-col items-center gap-4 text-center"
                >
                  <span className="flex size-16 items-center justify-center rounded-full border border-border bg-neutral-light text-accent transition-colors duration-300 group-hover:border-accent/50 group-hover:bg-primary group-hover:text-neutral-light sm:size-[4.5rem]">
                    <Icon
                      className="icon-hover size-7 sm:size-8"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </span>
                  <h3 className="font-sans text-[0.9375rem] font-medium tracking-[0.02em] text-primary">
                    {item.title}
                  </h3>
                </a>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
