type ProjectCardProps = {
  title: string
  category: string
  image: string
  className?: string
}

export function ProjectCard({
  title,
  category,
  image,
  className = "",
}: ProjectCardProps) {
  return (
    <article
      className={`group relative h-full min-h-[220px] overflow-hidden rounded-[20px] ${className}`}
    >
      <div className="img-zoom absolute inset-0">
        <img
          src={image}
          alt={`${title} — ${category}`}
          className="size-full object-cover"
          loading="lazy"
        />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <p className="text-[12px] tracking-[0.14em] text-neutral-light/70 uppercase">
          {category}
        </p>
        <h3 className="mt-1 font-display text-xl font-normal text-neutral-light md:text-[1.35rem]">
          {title}
        </h3>
      </div>
    </article>
  )
}
