import { Container } from "./ui/Container"
import { Button } from "./ui/Button"
import { contact } from "../data/content"
import { useReveal } from "../hooks/useReveal"

const CTA_IMAGE =
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=80"

export function CTA() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="contato"
      ref={ref}
      className="py-24 md:py-28 lg:py-32"
      aria-labelledby="cta-title"
    >
      <Container>
        <div className="reveal relative overflow-hidden rounded-[24px]">
          <div className="absolute inset-0">
            <img
              src={CTA_IMAGE}
              alt=""
              className="size-full object-cover"
              loading="lazy"
              aria-hidden
            />
            <div
              className="absolute inset-0"
              style={{ background: "rgba(25, 30, 38, 0.72)" }}
              aria-hidden
            />
          </div>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-8 py-14 sm:px-12 md:flex-row md:items-center md:px-16 md:py-16 lg:px-20">
            <h2
              id="cta-title"
              className="max-w-xl text-section text-neutral-light"
            >
              Vamos transformar seu espaço?
            </h2>
            <Button
              href={contact.whatsappHref}
              variant="accent"
              size="lg"
              showArrow
              className="shrink-0"
            >
              Solicitar orçamento
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
