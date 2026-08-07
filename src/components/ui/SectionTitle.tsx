type SectionTitleProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
  light?: boolean
  className?: string
  titleId?: string
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
  titleId,
}: SectionTitleProps) {
  const alignment =
    align === "center"
      ? "mx-auto text-center items-center"
      : "mx-auto items-center text-center lg:mx-0 lg:items-start lg:text-left"

  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignment} ${className}`}>
      {eyebrow && (
        <span className="text-small font-medium tracking-[0.22em] text-accent uppercase">
          {eyebrow}
        </span>
      )}
      <h2
        id={titleId}
        className={`text-section ${light ? "text-neutral-light" : "text-primary"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-body max-w-2xl ${
            light ? "text-neutral-light/75" : "text-dark/70"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
