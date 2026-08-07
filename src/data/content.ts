import moveis1 from "../assets/images/site/moveis-1.jpg"
import moveis2 from "../assets/images/site/moveis-2.jpg"
import moveis3 from "../assets/images/site/moveis-3.jpg"
import moveis4 from "../assets/images/site/moveis-4.jpg"
import insta1 from "../assets/images/instagram/insta-1.png"
import insta2 from "../assets/images/instagram/insta-2.png"
import insta3 from "../assets/images/instagram/insta-3.png"
import insta4 from "../assets/images/instagram/insta-4.png"
import insta5 from "../assets/images/instagram/insta-5.png"
import insta6 from "../assets/images/instagram/insta-6.png"

export const siteImages = {
  hero: moveis1,
  about: moveis2,
  cta: moveis3,
} as const

export const navLinks = [
  { label: "Home", href: "#topo" },
  { label: "Sobre", href: "#sobre" },
  { label: "Ambientes", href: "#ambientes" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
] as const

export const contact = {
  phone: "(11) 99720-9471",
  phoneHref: "tel:+5511997209471",
  email: "linemoveismarcenaria@gmail.com",
  emailHref: "mailto:linemoveismarcenaria@gmail.com",
  instagram: "https://www.instagram.com/line_moveisplanejados/",
  instagramHandle: "@line_moveisplanejados",
  hours: {
    weekdays: "Seg a Sex · 9h às 17h",
    extra: "Sáb e feriados · somente orçamentos",
  },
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
  { title: "Adegas", icon: "Wine" as const },
  { title: "Painéis TV", icon: "Tv" as const },
  { title: "Área de Serviço", icon: "LayoutGrid" as const },
  { title: "Lavanderias", icon: "DoorOpen" as const },
] as const

export const projects = [
  {
    title: "Residência Alphaville",
    category: "Casa completa",
    location: "Alphaville, SP",
    description:
      "Projeto completo de marcenaria em MDF, com acabamentos alinhados à paleta do ambiente.",
    image: moveis1,
  },
  {
    title: "Casa Riviera",
    category: "Cozinha",
    location: "Riviera de São Lourenço, SP",
    description:
      "Cozinha e área gourmet sob medida, com ferragens Renna e atenção a cada detalhe.",
    image: moveis2,
  },
  {
    title: "Residência Aldeia da Serra",
    category: "Apartamento completo",
    location: "Aldeia da Serra, SP",
    description:
      "Ambientes integrados — living, painéis e dormitórios — desenhados à mão e sob medida.",
    image: moveis3,
  },
  {
    title: "Apartamento Moema",
    category: "Living",
    location: "Moema, SP",
    description:
      "Painéis, estantes e marcenaria que organizam o living com proporção e funcionalidade.",
    image: moveis4,
  },
] as const

export const instagramFeed = [
  { src: insta1, alt: "Projeto Line no Instagram" },
  { src: insta2, alt: "Projeto Line no Instagram" },
  { src: insta3, alt: "Projeto Line no Instagram" },
  { src: insta4, alt: "Projeto Line no Instagram" },
  { src: insta5, alt: "Projeto Line no Instagram" },
  { src: insta6, alt: "Projeto Line no Instagram" },
] as const

export const reasons = [
  {
    title: "Projetos personalizados",
    description:
      "Cada ambiente é desenhado à mão, a partir das suas rotinas, do espaço e do estilo que você deseja viver.",
    icon: "Home" as const,
  },
  {
    title: "Materiais selecionados",
    description:
      "Trabalhamos com MDF e ferragens Renna. Cada cor é acertada na paleta física do fornecedor.",
    icon: "Gem" as const,
  },
  {
    title: "Instalação profissional",
    description:
      "Da medição à montagem: equipe própria cuida de cada detalhe até a entrega do ambiente pronto.",
    icon: "Wrench" as const,
  },
  {
    title: "Garantia de 1 ano",
    description:
      "Garantia de 1 ano pelo serviço. Em 7 dias, manutenção em caso de mau funcionamento de dobradiças ou corrediças.",
    icon: "Shield" as const,
  },
] as const

export const timeline = [
  {
    step: "01",
    title: "Atendimento",
    description:
      "Você chama no WhatsApp. Visitamos a casa, medimos as paredes e conversamos sobre acabamentos e materiais.",
    icon: "MessageCircle" as const,
  },
  {
    step: "02",
    title: "Orçamento e desenho",
    description:
      "Fazemos o orçamento inicial. Após aprovação, o projeto é desenhado à mão, processo minucioso, cor a cor.",
    icon: "PenTool" as const,
  },
  {
    step: "03",
    title: "Fabricação",
    description:
      "Produzimos o material com MDF e ferragens Renna, alinhando cada acabamento à paleta física do fornecedor.",
    icon: "Hammer" as const,
  },
  {
    step: "04",
    title: "Entrega e instalação",
    description:
      "Entregamos e instalamos no local, com ajustes finais para o ambiente ficar pronto para o uso.",
    icon: "PackageCheck" as const,
  },
] as const

export const stats = [
  { value: 800, prefix: "+", suffix: "", label: "Atendimentos" },
  {
    value: 1979,
    prefix: "",
    suffix: "",
    label: "Tradição desde",
    animate: false,
  },
  { value: 1, prefix: "", suffix: " ano", label: "De garantia" },
  { value: 100, prefix: "", suffix: "%", label: "Projetos sob medida" },
] as const

export const testimonials = [
  {
    name: "Ana Carolina",
    initial: "A",
    avatarColor: "#5B7C99",
    timeAgo: "há 2 semanas",
    quote:
      "Fizemos a cozinha e o painel da sala com a Line. Do WhatsApp à instalação, tudo muito cuidadoso. O resultado ficou exatamente como combinamos.",
  },
  {
    name: "Ricardo M.",
    initial: "R",
    avatarColor: "#6B8F71",
    timeAgo: "há 1 mês",
    quote:
      "Terceiro ambiente que fazemos com eles. Prazo cumprido, acabamento impecável e atendimento transparente do orçamento à entrega.",
  },
  {
    name: "Helena Martins",
    initial: "H",
    avatarColor: "#B88A63",
    timeAgo: "há 1 mês",
    quote:
      "Projeto do apartamento em Moema: closets, mesas e área de serviço. Desenho à mão e cores acertadas na paleta. Recomendo de verdade.",
  },
  {
    name: "Marcos P.",
    initial: "M",
    avatarColor: "#8B6B8E",
    timeAgo: "há 2 meses",
    quote:
      "Casa completa em Alphaville. Equipe profissional, ferragens de qualidade e instalação bem feita. Vale cada centavo.",
  },
  {
    name: "Juliana S.",
    initial: "J",
    avatarColor: "#C47A6A",
    timeAgo: "há 3 meses",
    quote:
      "Atendimento no sábado só para orçamento foi ótimo. Mediram tudo na nossa casa e o projeto saiu do jeitinho que queríamos.",
  },
  {
    name: "Fernando L.",
    initial: "F",
    avatarColor: "#4A7C8C",
    timeAgo: "há 3 meses",
    quote:
      "Marcenaria sob medida com MDF e Renna. Processo minucioso e garantia de verdade. Já indico para amigos e família.",
  },
  {
    name: "Camila R.",
    initial: "C",
    avatarColor: "#9A7B5A",
    timeAgo: "há 4 meses",
    quote:
      "Adega e área gourmet em Jundiaí. A Line acompanhou cada detalhe e a instalação ficou perfeita. Super indico.",
  },
  {
    name: "Pedro A.",
    initial: "P",
    avatarColor: "#5A6B8C",
    timeAgo: "há 4 meses",
    quote:
      "Orçamento claro, contrato digital e prazo de cerca de 40 dias. Cumpriram tudo o que combinaram. Excelente experiência.",
  },
] as const

export const faqs = [
  {
    question: "Qual o prazo médio de um projeto?",
    answer:
      "O prazo médio é de 35 a 45 dias úteis, conforme a complexidade do projeto.",
  },
  {
    question: "Como funciona o orçamento?",
    answer:
      "Fazemos um orçamento para captar a ideia do projeto inicial. Após a aprovação, geramos contrato assinado digitalmente por ambas as partes, com informações sobre o produto, pagamento e envio da entrada.",
  },
  {
    question: "Vocês trabalham com o arquiteto do cliente?",
    answer:
      "Não trabalhamos com arquiteto. Caso o cliente queira um profissional para acompanhar a obra, fica à disposição dele contratar.",
  },
  {
    question: "Quais regiões vocês atendem?",
    answer:
      "Atendemos todas as regiões de São Paulo e imediações, Grande São Paulo e arredores, como Campinas e Mogi.",
  },
  {
    question: "Há garantia nos móveis?",
    answer:
      "Sim. Oferecemos garantia de 1 ano pelo serviço. Em caso de mau funcionamento de dobradiças ou corrediças, a manutenção é feita em até 7 dias.",
  },
] as const
