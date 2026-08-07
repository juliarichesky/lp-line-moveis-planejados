import { Clock, Mail, Phone } from "lucide-react"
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

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0f1620] pb-10 pt-20 text-neutral-light md:pb-12 md:pt-24">
      <Container>
        <div className="grid gap-12 text-center md:grid-cols-2 md:text-left lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-center md:items-start lg:col-span-4">
            <a href="#topo" className="inline-flex items-center">
              <img
                src="/line-branco.png"
                alt="Line Móveis Planejados"
                className="h-14 w-auto object-contain sm:h-16"
                width={240}
                height={64}
              />
            </a>
            <p className="mt-5 max-w-xs text-small text-neutral-light/55">
              Móveis sob medida desde 1979. Grande São Paulo e imediações.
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
            <ul className="mx-auto mt-5 grid w-full max-w-[22rem] grid-cols-[1.25rem_1fr] items-start gap-x-3 gap-y-4 text-left text-[15px] text-neutral-light/75 md:mx-0 md:max-w-none">
              <Phone className="mt-0.5 size-4 text-accent" strokeWidth={1.5} aria-hidden />
              <a
                href={contact.phoneHref}
                className="transition-colors hover:text-accent"
              >
                {contact.phone}
              </a>

              <Mail className="mt-0.5 size-4 text-accent" strokeWidth={1.5} aria-hidden />
              <a
                href={contact.emailHref}
                className="break-all transition-colors hover:text-accent"
              >
                {contact.email}
              </a>

              <Clock className="mt-0.5 size-4 text-accent" strokeWidth={1.5} aria-hidden />
              <span className="flex flex-col gap-1">
                <span>{contact.hours.weekdays}</span>
                <span className="text-[13px] text-neutral-light/50">
                  {contact.hours.extra}
                </span>
              </span>

              <InstagramIcon className="mt-0.5 size-4 text-accent" />
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {contact.instagramHandle}
              </a>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-neutral-light/10 pt-8 text-center text-small text-neutral-light/40 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© {year} Line Móveis Planejados. Todos os direitos reservados.</p>
          <p className="tracking-[0.06em]">São Paulo · Brasil</p>
        </div>
      </Container>
    </footer>
  )
}
