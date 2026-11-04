// Conteúdo do site, recolhido de https://imali.co.mz (ver docs/imali-brief.md).
// Nenhum número ou testemunho inventado: só factos publicados pela iMali.

export const links = {
  playStore: "https://play.google.com/store/apps/details?id=com.imali.payapp",
  appStore: "https://apps.apple.com/pt/app/imali/id6448987913",
  tel: "tel:+258846002000",
  telLabel: "(+258) 84 600 2000",
  email: "mailto:Info@imali.co.mz",
  emailLabel: "Info@imali.co.mz",
  address: "Av. Agostinho Neto, 1982, 1º Andar, Flat nº 8, Maputo",
  instagram: "https://www.instagram.com/imalimoz/",
  facebook: "https://facebook.com/imalimoz",
  linkedin: "https://www.linkedin.com/company/imalimoz/",
  twitter: "https://twitter.com/imalimoz",
  original: "https://imali.co.mz",
};

export const nav = [
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Cartões", href: "#cartoes" },
  { label: "Comerciantes", href: "#comerciantes" },
  { label: "FAQ", href: "#faq" },
];

// Parceiros/serviços da faixa abaixo do hero. `logo` aponta para public/logos;
// sem `logo`, a faixa mostra o nome em texto até haver um ficheiro oficial
// (basta colocar o PNG/SVG com fundo transparente e preencher o campo).
// `height` (px) afina o tamanho visual de cada logo, já que as proporções variam muito.
export const partners = [
  { name: "M-Pesa", logo: "/logos/mpesa.png", height: 52 },
  { name: "e-Mola", logo: "/logos/emola.png", height: 48 },
  { name: "mKesh", logo: "/logos/mkesh.png", height: 48 },
  { name: "Vodacom", logo: "/logos/vodacom.webp", height: 40 },
  { name: "Tmcel", logo: "/logos/tmcel.png", height: 36 },
  { name: "Movitel", logo: "/logos/movitel.png", height: 48 },
  { name: "EDM", logo: "/logos/edm.png", height: 52 },
  { name: "DStv", logo: "/logos/dstv.png", height: 30 },
  { name: "AdRM", logo: "/logos/adrm.png", height: 60 },
];

export const steps = [
  {
    icon: "Download",
    title: "Instala a app",
    text: "Procura iMali na Google Play Store ou na App Store e baixa a app.",
  },
  {
    icon: "UserPlus",
    title: "Cria a tua conta",
    text: "Escolhe CRIAR CONTA e preenche os teus dados.",
  },
  {
    icon: "KeyRound",
    title: "Confirma e define o PIN",
    text: "Insere o código de 6 dígitos enviado por SMS e define o teu PIN de 4 dígitos.",
  },
  {
    icon: "QrCode",
    title: "Carrega e paga",
    text: "Carrega a conta no ATM, eBanking ou Conta Móvel com a tua ENTIDADE e REFERÊNCIA. Depois, é só ler o QR code.",
  },
];

// Tipos de conta (secção "0 MT"). Sem limites nem taxas por decisão do cliente; o detalhe
// fica para o "Saber mais", que leva à secção correspondente.
export const accounts = [
  {
    id: "pessoal",
    icon: "UserRound",
    name: "Conta Pessoal",
    text: "Para o teu dia-a-dia: paga, envia e recebe com o telemóvel.",
    points: ["Paga em lojas com QR code", "Envia, recebe e pede dinheiro", "Recargas, Credelec, TV e água"],
    href: "#funcionalidades",
  },
  {
    id: "business",
    icon: "Building2",
    name: "Conta Business",
    text: "Para o teu negócio: recebe pagamentos de forma simples e segura.",
    points: ["QR estático, dinâmico ou pagamentos remotos", "Dinheiro imediatamente disponível", "Gestão das operações em tempo real"],
    highlight: {
      icon: "Code2",
      title: "API Gateway de pagamentos",
      text: "Liga o teu site, app ou sistema aos pagamentos iMali.",
    },
    href: "#comerciantes",
  },
];

export const features = [
  { icon: "QrCode", title: "Pagar com QR code", text: "Lê o código do comerciante, confirma com o PIN ou impressão digital e está pago." },
  { icon: "HandCoins", title: "Receber", text: "Recebe dinheiro dos teus contactos lendo um QR code. É seguro e instantâneo." },
  { icon: "Send", title: "Transferir", text: "Para contactos iMali, por QR code, e em breve para carteiras móveis e NIB." },
  { icon: "Smartphone", title: "Recargas", text: "Recargas Vodacom, TMcel e Movitel, a qualquer hora." },
  { icon: "Tv", title: "Pacotes de TV", text: "A subscrição acabou? Paga na app, sem sair de casa." },
  { icon: "Zap", title: "Credelec", text: "Guarda vários contadores na lista e compra Credelec sempre que precisares." },
  { icon: "Droplets", title: "Água", text: "Vê se tens facturas em dívida e paga do sofá de casa." },
  { icon: "Users", title: "Pedir dinheiro", text: "Precisas de dinheiro à última hora? Pede a amigos e familiares na app." },
  { icon: "Wallet", title: "Depósito", text: "Adiciona dinheiro por carteira móvel ou serviço bancário, com ENTIDADE e REFERÊNCIA." },
];

export const comparison = {
  columns: ["iMali", "Dinheiro e filas"],
  rows: [
    ["Pagar numa loja", "Lês um QR code", "Troco, contas e espera"],
    ["Custo nas operações da app", "0 MT", "Deslocações e tempo perdido"],
    ["Histórico", "Movimentos por categoria", "Sem registo"],
    ["Segurança", "PIN ou impressão digital", "Risco de perda ou furto"],
    ["Contas da casa", "Credelec, água e TV na app", "Filas e deslocações"],
  ],
};

// `image`: cartão recortado (public/imali); `accent`: cor que tinge, de forma discreta, o fundo da secção;
// `circle`: cor do círculo grande do próprio cartão, usada na marca de água atrás do slider.
export const cardVariants = [
  {
    name: "Padrão",
    text: "Todas as tuas necessidades de movimentar a conta digital asseguradas.",
    image: "/imali/cartao-padrao.webp",
    accent: "#4fb06a",
    circle: "#99d0a3",
  },
  {
    name: "Para Ela",
    text: "Funcionalidades pensadas para mulheres activas.",
    image: "/imali/cartao-para-ela.webp",
    accent: "#d369ab",
    circle: "#ebb6d7",
  },
  {
    name: "Business",
    text: "Vantagens para clientes com maior nível de exigência.",
    image: "/imali/cartao-executivo.webp",
    accent: "#2f6b3f",
    circle: "#386f42",
  },
];

export const useCases = [
  { title: "Restaurantes", text: "Paga a conta lendo o QR code do estabelecimento." },
  { title: "Portagens", text: "Paga a portagem na hora, sem contacto com dinheiro." },
  { title: "O informal", text: "Paga serviços de trabalhadores informais de forma rápida." },
  { title: "Lojas e sites", text: "Compras em lojas e no comércio electrónico com o QR da loja." },
  { title: "Escolas", text: "Subconta com cartão NFC para a cantina: carregas à distância e vês os consumos em tempo real." },
];

export const apiModes = [
  "A Paytek gera o QR code iMali que apresentas ao cliente final.",
  "Geras o teu próprio QR code e informas a Paytek do identificador, da loja iMali e do valor.",
  "Na tua app de vendas, ofereces a opção de pagar com a conta iMali.",
];

export const merchantDocs = [
  "Documento de identidade (BI ou Passaporte)",
  "NUIT",
  "Alvará ou Licença do Município",
  "Certidão do registo comercial",
];

export const faq = [
  {
    q: "O que é o iMali?",
    a: "É uma conta digital concebida para pagamentos digitais. Pagas lendo o QR code do comerciante, envias, recebes ou pedes dinheiro a contactos com conta iMali, compras Credelec e recargas, e pagas a água e pacotes de TV.",
  },
  {
    q: "O serviço iMali está licenciado?",
    a: "Sim. O serviço está aprovado pelo Banco de Moçambique e a Paytek Tecnologias e Serviços de Pagamentos, Limitada está licenciada como instituição financeira, agregador e prestador de serviços de pagamento (registo especial de 8 de Julho de 2022).",
  },
  {
    q: "Quanto cobra o iMali pelas transacções?",
    a: "Nas operações dentro da app não há taxas: pagar em lojas, recargas, Credelec, TV, enviar e receber dinheiro são grátis.",
  },
  {
    q: "Como crio uma conta?",
    a: "Na app, escolhe CRIAR CONTA, preenche os dados, insere o código de 6 dígitos que recebes por SMS e define o teu PIN de 4 dígitos.",
  },
  {
    q: "Como carrego a minha conta?",
    a: "No ATM, eBanking ou Conta Móvel, na opção Pagamento de Serviços, usando a ENTIDADE e a REFERÊNCIA da tua conta (no ecrã principal, em Referência). O valor pode demorar até 20 minutos a aparecer.",
  },
  {
    q: "Qual é o limite de saldo e de operação?",
    a: "No Nível 1: saldo até 3.000 MT e 300 MT por operação. No Nível 2: saldo até 75.000 MT e 25.000 MT por operação. Para subir de nível, actualiza os teus documentos na app.",
  },
  {
    q: "Como pago numa loja?",
    a: "Abre a app, escolhe PAGAR, lê o QR code do comerciante, insere os dados e confirma com o PIN ou a impressão digital.",
  },
  {
    q: "Onde vejo as transacções anteriores?",
    a: "Na aba MOVIMENTOS, separadas por categoria.",
  },
];
