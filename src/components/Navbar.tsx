import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Menu, X } from "lucide-react"
import { Container } from "./ui/Container"
import { Button } from "./ui/Button"
import { navLinks } from "../data/content"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeHref, setActiveHref] = useState<string>(navLinks[0].href)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const ids = navLinks.map((link) => link.href.slice(1))
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`)
        }
      },
      {
        rootMargin: "-40% 0px -45% 0px",
        threshold: [0, 0.25],
      },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const onHero = !scrolled && !open
  const mutedColor = onHero ? "text-neutral-light/80" : "text-dark/70"

  const linkClass = (href: string, mobile = false) => {
    const active = activeHref === href
    if (mobile) {
      return [
        "link-underline w-fit py-3 text-2xl font-medium tracking-[0.03em] transition-colors duration-300",
        active ? "text-accent" : "text-primary hover:text-accent",
        active ? "is-active" : "",
      ].join(" ")
    }
    return [
      "link-underline text-[13px] tracking-[0.12em] uppercase transition-colors duration-300",
      active
        ? onHero
          ? "is-active text-accent"
          : "is-active text-accent"
        : mutedColor,
      !active && onHero ? "hover:text-neutral-light" : "",
      !active && !onHero ? "hover:text-accent" : "",
    ].join(" ")
  }

  const drawer =
    mounted &&
    createPortal(
      <div className="lg:hidden">
        <button
          type="button"
          aria-label="Fechar menu"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          className={[
            "fixed inset-0 z-[60] bg-primary/45 transition-opacity duration-300",
            open
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0",
          ].join(" ")}
        />

        <nav
          id="mobile-menu"
          aria-label="Menu mobile"
          aria-hidden={!open}
          className={[
            "fixed top-[4.75rem] right-0 bottom-0 z-[70] flex w-[min(20rem,88vw)] flex-col border-l border-border/60 bg-neutral-light shadow-[-16px_0_40px_rgba(0,0,0,0.14)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
        >
          <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-6 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={open ? 0 : -1}
                aria-current={activeHref === link.href ? "page" : undefined}
                className={linkClass(link.href, true)}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="border-t border-border/60 px-6 py-6">
            <Button
              href="#contato"
              className="w-full"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              Solicitar orçamento
            </Button>
          </div>
        </nav>
      </div>,
      document.body,
    )

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-[80] transition-all duration-500",
          scrolled || open
            ? "border-b border-border/60 bg-neutral-light/90 backdrop-blur-md"
            : "bg-transparent",
        ].join(" ")}
      >
        <Container className="grid h-[4.75rem] grid-cols-[1fr_auto] items-center gap-4 lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
          <a
            href="#topo"
            className="relative z-10 inline-flex items-center"
            aria-label="Line Móveis Planejados, início"
            onClick={() => setOpen(false)}
          >
            <img
              src={onHero ? "/line-branco.png" : "/line-dourado.png"}
              alt="Line Móveis Planejados"
              className="h-12 w-auto object-contain sm:h-14 lg:h-16"
              width={240}
              height={64}
            />
          </a>

          <nav
            className="hidden items-center gap-8 lg:flex xl:gap-10"
            aria-label="Principal"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeHref === link.href ? "page" : undefined}
                className={linkClass(link.href)}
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
              scrolled || open
                ? "border-border bg-white/50 text-primary"
                : "border-neutral-light/40 text-neutral-light"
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
      </header>

      {drawer}
    </>
  )
}
