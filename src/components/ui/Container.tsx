import type { ReactNode } from "react"

type ContainerProps = {
  children: ReactNode
  className?: string
  as?: "div" | "section" | "header" | "footer" | "nav"
  id?: string
}

export function Container({
  children,
  className = "",
  as: Tag = "div",
  id,
}: ContainerProps) {
  return (
    <Tag
      id={id}
      className={`mx-auto w-full max-w-[1440px] px-6 lg:px-10 xl:px-14 ${className}`}
    >
      {children}
    </Tag>
  )
}
