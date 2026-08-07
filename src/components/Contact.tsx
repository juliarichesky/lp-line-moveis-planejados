import { Clock, Mail, Phone } from "lucide-react"
import { Container } from "./ui/Container"
import { SectionTitle } from "./ui/SectionTitle"
import { contact } from "../data/content"
import { useReveal } from "../hooks/useReveal"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

const items = [
  {
    label: "Telefone",
    value: contact.phone,
    href: contact.phoneHref,
    icon: Phone,
  },
  {
    label: "E-mail",
    value: contact.email,
    href: contact.emailHref,
    icon: Mail,
  },
  {
    label: "Instagram",
    value: contact.instagramHandle,
    href: contact.instagram,
    icon: InstagramIcon,
    external: true,
  },
] as const

export function Contact() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="contato"
      ref={ref}
      className="section bg-gradient-to-b from-transparent via-neutral/25 to-transparent"
      aria-labelledby="contato-title"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal text-center lg:col-span-5 lg:text-left">
            <SectionTitle
              title="Contato"
              description="Fale conosco pelo WhatsApp, telefone ou e-mail. Atendemos a Grande São Paulo e imediações."
              titleId="contato-title"
              className="mx-auto lg:mx-0"
            />
          </div>

          <ul className="reveal reveal-delay-2 grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {items.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...("external" in item && item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex h-full flex-col items-center gap-4 rounded-[20px] border border-border/80 bg-white/70 p-6 text-center transition-colors hover:border-accent/40 sm:items-start sm:text-left md:p-7"
                  >
                    <Icon
                      className="size-5 text-accent transition-transform duration-300 group-hover:scale-105"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-[12px] font-medium tracking-[0.16em] text-dark/45 uppercase">
                        {item.label}
                      </p>
                      <p className="mt-2 text-[1.05rem] font-medium break-all text-primary">
                        {item.value}
                      </p>
                    </div>
                  </a>
                </li>
              )
            })}

            <li>
              <div className="flex h-full flex-col items-center gap-4 rounded-[20px] border border-border/80 bg-white/70 p-6 text-center sm:items-start sm:text-left md:p-7">
                <Clock
                  className="size-5 text-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <div>
                  <p className="text-[12px] font-medium tracking-[0.16em] text-dark/45 uppercase">
                    Horário
                  </p>
                  <p className="mt-2 text-[1.05rem] font-medium text-primary">
                    {contact.hours.weekdays}
                  </p>
                  <p className="mt-1 text-small text-dark/55">
                    {contact.hours.extra}
                  </p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  )
}
