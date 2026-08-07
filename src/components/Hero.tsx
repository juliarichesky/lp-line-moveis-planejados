import { Container } from "./ui/Container"
import { Button } from "./ui/Button"
import { siteImages } from "../data/content"

export function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-svh items-center overflow-hidden"
      aria-label="Apresentação"
    >
      <div className="absolute inset-0">
        <img
          src={siteImages.hero}
          alt="Marcenaria sob medida Line Móveis Planejados"
          className="size-full object-cover"
          fetchPriority="high"
          decoding="async"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(15, 22, 32, 0.92) 0%, rgba(20, 30, 42, 0.72) 28%, rgba(26, 35, 46, 0.35) 55%, transparent 76%)",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15, 22, 32, 0.55) 0%, transparent 40%)",
          }}
          aria-hidden
        />
      </div>

      <Container className="relative z-10 w-full py-32 md:py-36 lg:py-40">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-[38rem] lg:text-left">
          <h1 className="hero-fade text-hero text-neutral-light">
            Projetamos ambientes
            <br />
            que refletem <em className="italic font-normal">seu</em>
            <br />
            estilo de vida.
          </h1>
          <p className="hero-fade hero-fade-delay mx-auto mt-5 max-w-md text-[1.05rem] font-normal leading-relaxed tracking-normal text-neutral-light/85 md:mt-6 lg:mx-0">
            Design sob medida, funcionalidade e acabamento impecável para
            transformar cada espaço da sua casa.
          </p>
          <div className="hero-fade hero-fade-delay-2 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:mt-12 lg:justify-start">
            <Button href="#contato" variant="primary" size="lg">
              Solicitar orçamento
            </Button>
            <Button href="#projetos" variant="ghost" size="lg" showPlay>
              Conhecer projetos
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
