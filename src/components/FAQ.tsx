import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Container } from "./ui/Container"
import { faqs } from "../data/content"
import { useReveal } from "../hooks/useReveal"

export function FAQ() {
  const ref = useReveal<HTMLElement>()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      ref={ref}
      className="section"
      aria-labelledby="faq-title"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          <div className="reveal mx-auto max-w-xl text-center lg:col-span-4 lg:mx-0 lg:max-w-none lg:text-left">
            <h2 id="faq-title" className="text-section text-primary">
              Perguntas frequentes
            </h2>
            <p className="mt-5 text-body text-dark/70 lg:max-w-sm">
              Transparência faz parte do ofício. Se algo não estiver aqui, fale
              conosco.
            </p>
          </div>

          <div className="reveal reveal-delay-2 lg:col-span-8">
            <ul className="divide-y divide-border border-y border-border">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index
                const panelId = `faq-panel-${index}`
                const buttonId = `faq-button-${index}`

                return (
                  <li key={faq.question}>
                    <button
                      id={buttonId}
                      type="button"
                      className="flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span className="text-[clamp(1.1rem,1rem+0.4vw,1.3rem)] font-medium tracking-[-0.015em] text-primary">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={[
                          "size-5 shrink-0 text-accent transition-transform duration-400",
                          isOpen ? "rotate-180" : "",
                        ].join(" ")}
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={[
                        "grid transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isOpen
                          ? "grid-rows-[1fr] pb-7 opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      ].join(" ")}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl text-body text-dark/65">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
