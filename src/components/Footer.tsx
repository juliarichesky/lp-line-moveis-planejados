import { Mail, MapPin, Phone } from "lucide-react"
import { Container } from "./ui/Container"
import { contact, navLinks } from "../data/content"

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

function PinterestIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12c0 2.5 1.5 4 3.2 4 .9 0 1.5-.5 1.5-1.3 0-.4-.1-.8-.3-1.2l-.8-3.2" />
      <path d="M10.5 8.5c.4-.6 1.1-1 1.9-1 1.4 0 2.4 1 2.4 2.6 0 2-1.1 3.4-2.7 3.4-.7 0-1.3-.4-1.5-.9" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0f1620] pb-10 pt-16 text-neutral-light md:pt-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <a href="#topo" className="inline-flex flex-col leading-none">
              <span className="font-display text-[1.75rem] font-normal tracking-[0.14em]">
                LINE
              </span>
              <span className="mt-1 text-[9px] font-medium tracking-[0.28em] text-neutral-light/55 uppercase">
                Móveis Planejados
              </span>
            </a>
            <p className="mt-5 max-w-xs text-small text-neutral-light/55">
              Móveis sob medida com critério arquitetônico. São Paulo.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.2em] text-neutral-light/40 uppercase">
              Navegação
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline text-[15px] text-neutral-light/75"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.2em] text-neutral-light/40 uppercase">
              Contato
            </p>
            <ul className="mt-5 space-y-4 text-[15px] text-neutral-light/75">
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-3 transition-colors hover:text-accent"
                >
                  <Phone className="size-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="inline-flex items-center gap-3 transition-colors hover:text-accent"
                >
                  <Mail className="size-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
                  {contact.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
                <span>{contact.address}</span>
              </li>
            </ul>

            <div className="mt-8 flex gap-3">
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-neutral-light/20 text-neutral-light/70 transition-colors hover:border-accent hover:text-accent"
                aria-label="Instagram"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={contact.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-neutral-light/20 text-neutral-light/70 transition-colors hover:border-accent hover:text-accent"
                aria-label="Pinterest"
              >
                <PinterestIcon className="size-4" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-neutral-light/20 text-neutral-light/70 transition-colors hover:border-accent hover:text-accent"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-neutral-light/10 pt-8 text-small text-neutral-light/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Line Móveis Planejados. Todos os direitos reservados.</p>
          <p className="tracking-[0.06em]">São Paulo · Brasil</p>
        </div>
      </Container>
    </footer>
  )
}
