# iMali — briefing (fonte: https://imali.co.mz, recolhido em 2026-11-04)

## Empresa
- **iMali** é uma conta digital moçambicana para pagamentos, operada pela **Paytek Tecnologias e Serviços de Pagamentos, Limitada**.
- Licenciada pelo **Banco de Moçambique** (instituição financeira, agregador e prestador de serviços de pagamento; registo especial de 8 de Julho de 2022). Rodapé: "Serviço Financeiro Regulado pelo Banco de Moçambique".
- Contacto: (+258) 84 600 2000 · Info@imali.co.mz · Av. Agostinho Neto, 1982, 1º Andar, Flat nº 8 (Maputo).
- Apps: Google Play `com.imali.payapp` · App Store `id6448987913`.
- Redes: instagram.com/imalimoz · facebook.com/imalimoz · twitter.com/imalimoz · linkedin.com/company/imalimoz.
- Tom de voz: segunda pessoa do singular ("tu"), português de Moçambique, frases curtas, slogans em MAIÚSCULAS ("Diferente, como tu!").

## Proposta de valor
- "A tua nova conta digital — possibilidades ilimitadas".
- Pagar em lojas lendo um **QR code**; pedir, enviar e receber dinheiro em tempo real.
- **Sem custos** nas operações dentro da app (tarifário: 0 meticais em todas as operações do cliente).
- "O teu conselheiro financeiro": controlo de despesas diárias e mensais; educação financeira; pontos no **Clube iMali**.
- Cartão **VISA iMali** (débito, +44 milhões de POS/ATM no mundo) — "disponível brevemente": Padrão, Para Ela, Executivo.

## Funcionalidades (página /funcionalidades)
Pagar (QR) · Receber · Transferir (QR, NIB, carteiras móveis, contactos iMali) · Recargas (Vodacom, TMcel, Movitel) · TV (pacotes) · Credelec (vários contadores) · Água (lista de contadores e faturas) · Pedir dinheiro · Depósito (carteira móvel/banco; ATM, eBanking, Conta Móvel com ENTIDADE + REFERÊNCIA; até 20 min).

## Casos de uso
QR nos restaurantes · Pagamento em portagens · Pagar o informal · e-commerce · Escolas (subconta "Cartão de pagamento" com cartão NFC para a cantina da Escola Americana; pais carregam remotamente e vêem consumos em tempo real).

## Limites (KYC)
- Nível 1: saldo máx. 3.000 MT; máx. 300 MT por operação.
- Nível 2: saldo máx. 75.000 MT; máx. 25.000 MT por operação (actualizar documentos na app: documento com fotografia + selfie).

## Criar conta (FAQ)
CRIAR CONTA → dados → código de 6 dígitos por SMS → PIN de 4 dígitos. Interoperabilidade SIMOrede brevemente (carteiras e NIB).

## Para comerciantes
- Adesão: ligar (+258) 84 600 2000 ou email; levar BI/Passaporte, NUIT, Alvará/Licença do Município, Certidão do registo comercial.
- Formulário de registo: nome, email, telefone, loja, ramo (Banca, Combustíveis, Crédito, Desporto, Educação, Entretenimento, Papelaria, Restauração, Saúde, Seguros, Transporte, Vestuário, Outro), província.
- **API** (sandbox mediante aprovação): 3 modos — Paytek gera o QR; parceiro gera o seu QR e informa a Paytek; botão "pagar com iMali" dentro da app do parceiro.

## Navegação actual
Conta digital · Cartões · Comerciantes · Tarifário · Contacto · API · FAQ/Suporte · Termos e referências · Políticas de privacidade.

## Identidade visual
- Logótipo: wordmark "iMali®" em carvão com um "M" cortado por um chevron verde (`public/imali/logo-main.png`).
- Cores: carvão `#2b2b2b` (aprox.), verde `#60A802` (confirmado no CSS), cinza claro `#EBEBEB`/`#FAFCFA`; cartões usam verdes claro/médio/escuro.
- Tipografia actual: Lemon Milk (títulos, maiúsculas) + Lato (corpo).
- Imagens: mockup de telemóvel, cartões VISA, 2 fotos pexels (`public/imali/`).

## Lacunas / cuidados
- Página "Sobre nós" é lorem ipsum; blog são 6 posts de modelo; Termos não extraíveis automaticamente.
- Campanhas antigas (Dia dos Namorados 2023, Natal 2022, Black Friday) — não reutilizar.
- Cartão VISA ainda "brevemente": não anunciar como disponível.
- Não inventar números (clientes, avaliações): o site da iMali não publica nenhum.
- Os logótipos e fotos são da iMali/pexels: confirmar autorização de uso antes de publicar.

## Observação visual da home actual (capturas de ecrã, 2026-11-04)
- Estrutura: navbar branca (logo + links em maiúsculas espaçadas + seletor PT/EN) → hero PRETO com título branco 72px "A TUA NOVA CONTA DIGITAL" e telemóvel inclinado a desvanecer para o preto → secção clara "POSSIBILIDADES ILIMITADAS" (telemóvel com grelha de serviços Pagar/Receber/Enviar/Recargas/TV/Credelec/Pedir Dinheiro/Água/Carregamento + botão contorno pílula) → "O TEU CONSELHEIRO FINANCEIRO" (foto com cantos 32px) → "FLEXIBILIDADE PERSONALIZADA" (3 cartões VISA empilhados) → "OS CUSTOS MAIS BAIXOS" em preto → "FICA POR DENTRO" com foto de fundo e CTA das lojas → rodapé cinza escuro `#2D2D2D`.
- Fonte dos títulos: Lemon Milk Medium, maiúsculas, 59-72px, cor `#404040` em fundo claro e branco em fundo preto. Corpo: Lato.
- Botões: pílula com contorno, sem preenchimento.
- Fundos: `#000` (hero e custos) e `#2D2D2D` (rodapé). O verde `#60A802` só aparece como detalhe (ícone activo da app e chevron do logótipo).
- Fraquezas a resolver no novo site: muito espaço vazio, sem prova social, sem comparação, sem simulador, sem FAQ na home, animação inexistente.
