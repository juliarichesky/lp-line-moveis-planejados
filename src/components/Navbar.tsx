import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Container } from "./ui/Container"
import { Button } from "./ui/Button"
import { navLinks } from "../data/content"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const onHero = !scrolled && !open
  const textColor = onHero ? "text-neutral-light" : "text-primary"
  const mutedColor = onHero ? "text-neutral-light/80" : "text-dark/70"

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "border-b border-border/60 bg-neutral-light/85 backdrop-blur-md"
          : "bg-transparent",
      ].join(" ")}
    >
      <Container className="grid h-[4.75rem] grid-cols-[1fr_auto] items-center gap-4 lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <a
          href="#topo"
          className={`relative z-10 flex flex-col leading-none ${textColor}`}
          aria-label="Line Móveis Planejados — início"
        >
          <span className="font-display text-[1.75rem] font-normal tracking-[0.14em]">
            LINE
          </span>
          <span className={`mt-1 text-[9px] font-medium tracking-[0.28em] uppercase ${mutedColor}`}>
            Móveis Planejados
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 lg:flex xl:gap-10"
          aria-label="Principal"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`link-underline text-[13px] tracking-[0.12em] uppercase ${mutedColor}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden justify-end lg:flex">
          <Button
            href="#contato"
            variant={onHero ? "outline" : "secondary"}
            size="md"
            className={!onHero ? "border-primary/30 text-primary" : ""}
          >
            Solicitar orçamento
          </Button>
        </div>

        <button
          type="button"
          className={`relative z-10 ml-auto inline-flex size-11 items-center justify-center rounded-full border lg:hidden ${
            onHero
              ? "border-neutral-light/40 text-neutral-light"
              : "border-border bg-white/50 text-primary"
          }`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X strokeWidth={1.5} className="size-5" />
          ) : (
            <Menu strokeWidth={1.5} className="size-5" />
          )}
        </button>
      </Container>

      <div
        id="mobile-menu"
        className={[
          "absolute inset-x-0 top-full border-b border-border/60 bg-neutral-light/95 backdrop-blur-md transition-all duration-400 lg:hidden",
          open
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0",
        ].join(" ")}
      >
        <Container className="flex flex-col gap-1 py-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-3 font-display text-2xl tracking-[0.03em] text-primary"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-6 border-t border-border pt-6">
            <Button
              href="#contato"
              className="w-full sm:w-auto"
              onClick={() => setOpen(false)}
            >
              Solicitar orçamento
            </Button>
          </div>
        </Container>
      </div>
    </header>
  )
}
