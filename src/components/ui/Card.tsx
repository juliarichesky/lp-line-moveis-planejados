import type { ReactNode } from "react"

type CardProps = {
  children: ReactNode
  className?: string
  interactive?: boolean
}

export function Card({
  children,
  className = "",
  interactive = true,
}: CardProps) {
  return (
    <div
      className={[
        "rounded-[20px] border border-border/80 bg-white/60 backdrop-blur-[2px]",
        "shadow-[0_15px_40px_rgba(0,0,0,0.06)]",
        interactive ? "card-motion" : "",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  )
}
