import { Container } from "./ui/Container"
import { Button } from "./ui/Button"
import { SectionTitle } from "./ui/SectionTitle"
import { contact, instagramFeed } from "../data/content"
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

export function Instagram() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id="instagram"
      ref={ref}
      className="section"
      aria-labelledby="instagram-title"
    >
      <Container>
        <div className="section-head reveal">
          <SectionTitle
            title="No Instagram"
            description={`Bastidores e projetos finalizados em ${contact.instagramHandle}.`}
            align="center"
            className="mx-auto"
            titleId="instagram-title"
          />
        </div>

        <ul className="reveal reveal-delay-2 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5">
          {instagramFeed.map((item, index) => (
            <li key={item.src}>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="img-zoom group relative block aspect-square overflow-hidden rounded-[16px] md:rounded-[20px]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="size-full object-cover"
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <span
                  className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/35"
                  aria-hidden
                />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <InstagramIcon className="size-7 text-neutral-light sm:size-8" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="reveal reveal-delay-3 mt-10 flex justify-center md:mt-12">
          <Button
            href={contact.instagram}
            variant="primary"
            size="lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="inline-flex items-center gap-2.5">
              <InstagramIcon className="size-4" />
              Seguir {contact.instagramHandle}
            </span>
          </Button>
        </div>
      </Container>
    </section>
  )
}
