export const navLinks = [
  { label: "Home", href: "#topo" },
  { label: "Projetos", href: "#projetos" },
  { label: "Ambientes", href: "#ambientes" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
] as const

export const contact = {
  phone: "(11) 99720-9471",
  phoneHref: "tel:+5511997209471",
  email: "contato@linemoveis.com.br",
  emailHref: "mailto:contato@linemoveis.com.br",
  instagram: "https://instagram.com/linemoveisplanejados",
  pinterest: "https://pinterest.com/linemoveisplanejados",
  linkedin: "https://linkedin.com/company/linemoveisplanejados",
  address: "Alameda Casa Branca, 850 — Jardins, São Paulo",
  hours: "Seg a Sex · 9h às 18h",
  whatsappHref:
    "https://wa.me/5511997209471?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.",
} as const

export const environments = [
  { title: "Cozinhas", icon: "CookingPot" as const },
  { title: "Quartos", icon: "BedDouble" as const },
  { title: "Mesas", icon: "Table" as const },
  { title: "Closets", icon: "Shirt" as const },
  { title: "Salas", icon: "Sofa" as const },
  { title: "Home Office", icon: "Monitor" as const },
  { title: "Banheiros", icon: "Bath" as const },
  { title: "Área Gourmet", icon: "UtensilsCrossed" as const },
  { title: "Lavanderias", icon: "DoorOpen" as const },
  { title: "Estantes", icon: "BookOpen" as const },
  { title: "Painéis TV", icon: "Tv" as const },
  { title: "Área de Serviço", icon: "LayoutGrid" as const },
] as const

export const projects = [
  {
    title: "Residência Jardins",
    category: "Cozinha",
    location: "São Paulo, SP",
    description:
      "Marcenaria em freijó e ilha em pedra natural, desenhada para o fluxo da casa.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Apartamento Higienópolis",
    category: "Living",
    location: "São Paulo, SP",
    description:
      "Painéis e estantes que estruturam o living com silêncio visual e proporção.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Casa Cantareira",
    category: "Dormitório",
    location: "São Paulo, SP",
    description:
      "Closet e cabeceira sob medida, com acabamento artesanal e luz embutida.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Studio Pinheiros",
    category: "Home Office",
    location: "São Paulo, SP",
    description:
      "Bancada e nichos que organizam o trabalho sem perder leveza no ambiente.",
    image:
      "https://images.unsplash.com/photo-1618221118493-9cfa1a1c1701?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Cobertura Itaim",
    category: "Closet",
    location: "São Paulo, SP",
    description:
      "Closet completo com portas pivô, iluminação interna e ferragens premium.",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Residência Moema",
    category: "Área Gourmet",
    location: "São Paulo, SP",
    description:
      "Cozinha gourmet integrada, com madeira, aço e pedra em equilíbrio.",
    image:
      "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1600&q=80",
  },
] as const

export const reasons = [
  {
    title: "Projetos personalizados",
    description:
      "Cada ambiente nasce das suas rotinas, do espaço disponível e do estilo que você deseja viver.",
    icon: "Home" as const,
  },
  {
    title: "Materiais premium",
    description:
      "Freijó, carvalho, lacas e ferragens de alto padrão selecionados por beleza e durabilidade.",
    icon: "Gem" as const,
  },
  {
    title: "Instalação profissional",
    description:
      "Equipe especializada cuida de cada detalhe da montagem, com acabamento impecável.",
    icon: "Wrench" as const,
  },
  {
    title: "Qualidade garantida",
    description:
      "Compromisso com prazos, transparência no processo e garantia em todos os projetos.",
    icon: "Shield" as const,
  },
] as const

export const timeline = [
  {
    step: "01",
    title: "Consultoria",
    description:
      "Conversa inicial para entender desejos, rotina e referências do projeto.",
    icon: "MessageCircle" as const,
  },
  {
    step: "02",
    title: "Projeto",
    description:
      "Estudo técnico, plantas e visualização 3D para aprovação consciente.",
    icon: "PenTool" as const,
  },
  {
    step: "03",
    title: "Fabricação",
    description:
      "Produção em oficina própria com controle rigoroso de qualidade.",
    icon: "Hammer" as const,
  },
  {
    step: "04",
    title: "Instalação",
    description:
      "Montagem cuidadosa, ajustes finais e entrega do ambiente pronto.",
    icon: "PackageCheck" as const,
  },
] as const

export const stats = [
  { value: 850, prefix: "+", suffix: "", label: "Projetos realizados" },
  { value: 15, prefix: "", suffix: "", label: "Anos de experiência" },
  { value: 98, prefix: "", suffix: "%", label: "Satisfação" },
  { value: 100, prefix: "", suffix: "%", label: "Projetos sob medida" },
] as const

export const testimonials = [
  {
    quote:
      "A Line entendeu exatamente o que queríamos. O resultado superou nossas expectativas — cada detalhe pensado com cuidado e sofisticação.",
    name: "Ana Carolina",
    role: "São Paulo, SP",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    quote:
      "Processo transparente do início ao fim. A marcenaria conversa com a arquitetura da casa — parece que sempre esteve ali.",
    name: "Ricardo Mendes",
    role: "Campinas, SP",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    quote:
      "Profissionalismo raro. Prazos cumpridos, acabamento excepcional e uma equipe que trata o projeto como obra de arquitetura.",
    name: "Helena Martins",
    role: "São Paulo, SP",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
] as const
