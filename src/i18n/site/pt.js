/**
 * Build-time-only messages (português) for the indexable Astro pages and the
 * guides: SEO metadata and page copy. Kept out of src/i18n/pt.js on purpose:
 * that catalog is bundled with the client islands, this one is only imported
 * by build-time code through src/i18n/site/index.js.
 * Mirrors the structure (and parameter signatures) of site/es.js.
 */
export const pt = {
  guides: {
    navLabel: "Guias",
    homeTitle: "Guias de peso e balanceamento",
    homeIntro: "Aprenda a fazer o cálculo à mão e a entender os limites do seu avião.",
    indexTitle: "Guias de peso e balanceamento para pilotos | CheckCG",
    indexDescription:
      "Guias gratuitos de peso e balanceamento: como calcular o centro de gravidade, peso, braço e momento com um exemplo resolvido e como ler o envelope de CG.",
    indexH1: "Guias de peso e balanceamento",
    indexIntro:
      "Explicações claras para alunos, pilotos e instrutores. Cada guia termina com um link para a calculadora, para você praticar com o seu próprio avião.",
    breadcrumbHome: "Início",
    updated: "Atualizado:",
    faqTitle: "Perguntas frequentes",
    ctaTitle: "Teste na calculadora",
    ctaText:
      "Informe o peso vazio da ficha de peso e balanceamento e o peso de cada estação: o CheckCG calcula o CG na decolagem, no pouso e com zero combustível, e gera a planilha de carregamento. Grátis e offline.",
    ctaButton: "Abrir a calculadora",
    ctaAircraft: "Dados de referência por aeronave:",
    otherGuides: "Outros guias",
    readGuide: "Ler o guia",
    disclaimer:
      "Material de estudo. O POH/AFM e a ficha de peso e balanceamento da sua aeronave são a referência oficial.",
  },

  seo: {
    siteName: "CheckCG",
    ogLocale: "pt_BR",
    // Imagens para redes sociais (src/pages/og/**), geradas no build.
    og: {
      title: "Peso e balanceamento",
      tagline: "Calculadora grátis de centro de gravidade. Offline e sem cadastro.",
      envelope: "Envelope de CG",
    },
    languageLabel: "Idioma",
    calculatorTitle: "Calculadora interativa",
    loading: "Carregando a calculadora…",
    noscript:
      "A calculadora precisa de JavaScript. Os dados de referência desta página podem ser consultados sem ele.",
    appDescription:
      "Calculadora gratuita de peso e balanceamento (Weight & Balance) de aeronaves: centro de gravidade, envelope de CG e folha de carga. Funciona offline e sem cadastro.",
    home: {
      title: "Calculadora grátis de peso e balanceamento de aeronaves: CG e envelope | CheckCG",
      description:
        "Calcule o peso e balanceamento (massa e centragem) do seu avião em segundos: centro de gravidade, envelope de CG na decolagem e no pouso, e folha de carga para imprimir. Grátis, offline e sem cadastro.",
      h1: "Calculadora de peso e balanceamento de aeronaves",
      intro1:
        "O peso e balanceamento (Weight & Balance; em Portugal, massa e centragem) verifica, antes de cada voo, que a aeronave não ultrapasse o peso máximo e que o centro de gravidade (CG) fique dentro do envelope aprovado. Um CG fora dos limites afeta a estabilidade e o controle, mesmo com o peso total correto.",
      intro2:
        "O CheckCG soma o peso vazio e cada estação de carga (tripulação, passageiros, bagagem e combustível), calcula o momento e o CG resultantes e os compara com o envelope do fabricante, inclusive no pouso e sem combustível. Funciona no navegador, sem cadastro e offline.",
      aircraftListTitle: "Aeronaves disponíveis",
      aircraftLink: (/** @type {string} */ name) => `Peso e balanceamento ${name}`,
    },
    aircraft: {
      title: (/** @type {string} */ name) =>
        `Peso e balanceamento ${name}: calculadora grátis e folha de carga | CheckCG`,
      description: (/** @type {string} */ name, /** @type {string} */ maxWeight) =>
        `Calcule o peso e balanceamento do ${name} grátis: confira o peso máximo (${maxWeight}) e o CG no envelope na decolagem e no pouso, e imprima a folha de carga. Sem cadastro.`,
      h1: (/** @type {string} */ name) => `Peso e balanceamento ${name}`,
      intro: (/** @type {string} */ name, /** @type {string} */ tcds) =>
        `Calcule o peso total e o centro de gravidade do ${name} com os dados de referência de ${tcds}. Informe o peso de cada estação e a calculadora verifica o peso máximo e o envelope de CG na decolagem e no pouso.`,
      specsTitle: "Dados de peso e balanceamento",
      tcds: "Folha de dados (TCDS)",
      manufacturer: "Fabricante",
      engines: "Motores",
      maxWeight: "Peso máximo de decolagem",
      emptyWeight: "Peso vazio de referência",
      emptyArm: "Braço do peso vazio",
      cgLimits: "Limites de CG",
      cgLimitsValue: (/** @type {string} */ forward, /** @type {string} */ aft) =>
        `${forward} a ${aft} atrás do datum`,
      stationsTitle: "Estações de carga e braços",
      station: "Estação",
      arm: "Braço (in)",
      maxLoad: "Máximo (lbs)",
      combinedMax: (/** @type {string} */ stations, /** @type {string} */ max) =>
        `Máximo combinado de ${stations}: ${max} lbs`,
      envelopeTitle: "Pontos do envelope de CG",
      envelopeCaption:
        "Vértices do polígono do envelope (braço em polegadas atrás do datum, peso em libras).",
      point: "Ponto",
      envelopeArm: "Braço (in)",
      envelopeWeight: "Peso (lbs)",
      reliabilityTitle: "Confiabilidade dos dados e fontes",
      reliabilityLabel: "Confiabilidade:",
      reliabilityVerifiedComplete: "verificados com documentação oficial",
      reliabilityVerifiedPartial: "parcialmente verificados",
      reliabilityEstimated: "valores de referência estimados",
      lastVerified: "Última verificação:",
      sourcesLabel: "Fontes:",
      pendingLabel: "Pendente de verificação:",
      ownDataWarning:
        "O peso vazio e o seu braço variam em cada aeronave: use os do relatório de peso e balanceamento da sua aeronave (você pode cadastrá-los como aeronave personalizada na calculadora).",
      faqTitle: "Perguntas frequentes",
      faqWhatQ: (/** @type {string} */ name) =>
        `Como se calcula o peso e balanceamento do ${name}?`,
      faqWhatA: (/** @type {string} */ name) =>
        `Multiplica-se o peso de cada estação pelo seu braço para obter o momento, somam-se pesos e momentos (incluindo o peso vazio) e o CG é o momento total dividido pelo peso total. O ${name} está dentro dos limites quando o peso não excede o máximo e o ponto peso/CG fica dentro do envelope.`,
      faqMaxWeightQ: (/** @type {string} */ name) => `Qual é o peso máximo do ${name}?`,
      faqMaxWeightA: (
        /** @type {string} */ name,
        /** @type {string} */ maxWeight,
        /** @type {string} */ tcds
      ) =>
        `O peso máximo de decolagem de referência do ${name} é ${maxWeight}, segundo ${tcds}. Confirme sempre no POH/AFM da sua aeronave.`,
      faqCgQ: (/** @type {string} */ name) => `Quais são os limites de CG do ${name}?`,
      faqCgA: (
        /** @type {string} */ name,
        /** @type {string} */ forward,
        /** @type {string} */ aft
      ) =>
        `O CG do ${name} deve ficar entre ${forward} (limite dianteiro) e ${aft} (limite traseiro) atrás do datum. O limite efetivo depende do peso: o envelope desta página mostra a forma completa.`,
      faqOwnQ: (/** @type {string} */ name) => `Posso usar esta calculadora para o meu ${name}?`,
      faqOwnA: (/** @type {string} */ name) =>
        `Sim, como referência. Cada ${name} tem o seu próprio peso vazio e braço conforme o equipamento: cadastre-os a partir do relatório de peso e balanceamento como aeronave personalizada. O POH/AFM é sempre a referência oficial.`,
      otherAircraftTitle: "Outras aeronaves",
    },
  },
}
