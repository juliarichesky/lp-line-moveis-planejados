import { Container } from "./ui/Container"
import { Button } from "./ui/Button"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=2400&q=80"

export function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-svh items-center overflow-hidden"
      aria-label="Apresentação"
    >
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Cozinha planejada em madeira escura com ilha em mármore"
          className="size-full object-cover"
          fetchPriority="high"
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
        <div className="max-w-2xl lg:max-w-[38rem]">
          <h1 className="hero-fade text-hero text-neutral-light">
            Projetamos ambientes
            <br />
            que refletem <em className="italic font-normal">seu</em>
            <br />
            estilo de vida.
          </h1>
          <p className="hero-fade hero-fade-delay mt-5 max-w-md text-[1.05rem] font-normal leading-relaxed tracking-normal text-neutral-light/85 md:mt-6">
            Design sob medida, funcionalidade e acabamento impecável para
            transformar cada espaço da sua casa.
          </p>
          <div className="hero-fade hero-fade-delay-2 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center md:mt-12">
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
