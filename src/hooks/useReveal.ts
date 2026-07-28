import { useEffect, useRef } from "react"

export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    const markVisible = () => {
      node.classList.add("is-visible")
      node.querySelectorAll(".reveal").forEach((el) => {
        el.classList.add("is-visible")
      })
    }

    if (prefersReduced) {
      markVisible()
      return
    }

    const targets = Array.from(
      node.querySelectorAll<HTMLElement>(".reveal"),
    )

    if (targets.length === 0) {
      node.classList.add("reveal")
      targets.push(node)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    )

    targets.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return ref
}
