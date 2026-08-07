import { useEffect, useRef, useState } from "react"
import { Container } from "./ui/Container"
import { stats } from "../data/content"
import { useReveal } from "../hooks/useReveal"

function useCountUp(target: number, active: boolean, duration = 1600) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    if (prefersReduced) {
      setValue(target)
      return
    }

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, duration, target])

  return value
}

function StatItem({
  value,
  prefix = "",
  suffix,
  label,
  active,
  animate = true,
}: {
  value: number
  prefix?: string
  suffix: string
  label: string
  active: boolean
  animate?: boolean
}) {
  const count = useCountUp(value, active && animate)
  const display = animate ? count : value

  return (
    <div className="text-center">
      <p className="text-[clamp(2.5rem,1.8rem+2vw,3.75rem)] font-medium tracking-[-0.02em] text-neutral-light">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="mt-3 text-small tracking-[0.1em] text-neutral-light/60 uppercase">
        {label}
      </p>
    </div>
  )
}

export function Stats() {
  const ref = useReveal<HTMLElement>()
  const [active, setActive] = useState(false)
  const observed = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node || observed.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observed.current = true
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])

  return (
    <section
      ref={ref}
      className="section-band bg-primary"
      aria-label="Números do estúdio"
    >
      <Container>
        <div className="reveal grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} active={active} />
          ))}
        </div>
      </Container>
    </section>
  )
}
