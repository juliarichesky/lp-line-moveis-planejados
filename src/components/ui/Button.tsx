import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react"
import { ArrowRight, Play } from "lucide-react"

type ButtonVariant = "primary" | "secondary" | "ghost" | "light" | "accent" | "outline"
type ButtonSize = "md" | "lg"

type SharedProps = {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  showArrow?: boolean
  showPlay?: boolean
  className?: string
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonAsLink = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type ButtonProps = ButtonAsButton | ButtonAsLink

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-neutral-light hover:bg-secondary focus-visible:ring-accent",
  secondary:
    "bg-transparent text-primary border border-primary/25 hover:border-primary hover:bg-primary hover:text-neutral-light focus-visible:ring-primary",
  ghost:
    "bg-transparent text-neutral-light border border-neutral-light/50 hover:bg-neutral-light/10 focus-visible:ring-neutral-light",
  light:
    "bg-neutral-light text-primary hover:bg-white focus-visible:ring-accent",
  accent:
    "bg-accent text-neutral-light hover:bg-[#a67a56] focus-visible:ring-accent",
  outline:
    "bg-transparent text-neutral-light border border-neutral-light/70 hover:bg-neutral-light hover:text-primary focus-visible:ring-neutral-light",
}

const sizes: Record<ButtonSize, string> = {
  md: "px-7 py-3.5 text-[15px]",
  lg: "px-9 py-4 text-[15px]",
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  showArrow = false,
  showPlay = false,
  className = "",
  ...props
}: ButtonProps) {
  const classes = [
    "btn-motion inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-medium tracking-[0.04em]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-light",
    variants[variant],
    sizes[size],
    className,
  ].join(" ")

  const content = (
    <>
      {showPlay && (
        <span className="flex size-7 items-center justify-center rounded-full border border-current/40 transition-transform duration-300 group-hover:scale-110">
          <Play className="size-3 fill-current" strokeWidth={1.5} aria-hidden />
        </span>
      )}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="icon-hover size-[15px] shrink-0"
          strokeWidth={1.5}
          aria-hidden
        />
      )}
    </>
  )

  if ("href" in props && props.href) {
    const { href, ...rest } = props
    return (
      <a href={href} className={`group ${classes}`} {...rest}>
        {content}
      </a>
    )
  }

  const buttonProps = props as ButtonAsButton
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={`group ${classes}`}
      {...buttonProps}
    >
      {content}
    </button>
  )
}
