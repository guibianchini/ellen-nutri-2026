/* =====================================================
   ELLEN PESSOA NUTRICIONISTA - CONFIGURAÇÕES REVISADAS
   Arquivo: config.js
   Descrição: Configurações centralizadas do site
   Atualizado com base no questionário respondido
   ===================================================== */

const CONFIG = {
  // =====================================================
  // INFORMAÇÕES PESSOAIS E PROFISSIONAIS
  // =====================================================

  personal: {
    nome: "Ellen Pessoa",
    profissao: "Nutricionista",
    crn: {
      numero: "23095",
      completo: function () {
        return `CRN1 ${this.numero}`;
      },
    },
    especializacao: "Nutrição Esportiva e Obesidade",
    anosExperiencia: "3",
  },

  // =====================================================
  // CONTATO
  // =====================================================

  contato: {
    telefone: {
      numero: "63999437922",
      formatado: "(63) 99943-7922",
      whatsappLink: function () {
        return `https://wa.me/55${this.numero}`;
      },
      whatsappComMensagem: function (
        mensagem = "Olá! Gostaria de agendar uma consulta.",
      ) {
        return `https://wa.me/55${this.numero}?text=${encodeURIComponent(mensagem)}`;
      },
    },
    email: "ellenp.nutri@gmail.com",
    localizacao: {
      cidade: "Palmas",
      estado: "TO",
      completo: function () {
        return `${this.cidade}/${this.estado}`;
      },
      atendimento: "Presencial e Online",
    },
  },

  // =====================================================
  // URLs E REDES SOCIAIS
  // =====================================================

  urls: {
    site: "https://ellenpessoanutri.com.br",
    instagram: {
      perfil: "ellenpessoa.nutri",
      url: function () {
        return `https://instagram.com/${this.perfil}`;
      },
      posts: [
        {
          id: 1,
          url: "https://www.instagram.com/ellenpessoa.nutri/p/DRCM-IojR2n/",
          descricao: "Post sobre alimentação saudável",
        },
        {
          id: 2,
          url: "https://www.instagram.com/ellenpessoa.nutri/p/DRCM-IojR2n/",
          descricao: "Dica de nutrição",
        },
        {
          id: 3,
          url: "https://www.instagram.com/ellenpessoa.nutri/p/DRCM-IojR2n/",
          descricao: "Receita fitness",
        },
      ],
    },
    imagemCompartilhamento: "images/hero/ellen-pessoa-hero.jpg",
  },

  // =====================================================
  // ESTATÍSTICAS E NÚMEROS
  // =====================================================

  estatisticas: {
    totalPacientes: 500,
    totalPacientesFormatado: "+500",
  },

  // =====================================================
  // DEPOIMENTOS
  // =====================================================

  depoimentos: [
    {
      id: 1,
      nome: "Carla Mendes",
      resultado: "Perdeu 15kg - Corrida",
      texto:
        "Com o acompanhamento da Ellen consegui perder peso e melhorar meu desempenho nas corridas. O diferencial é o suporte em tempo real quando surgem dúvidas na rotina!",
      avatar: "images/depoimentos/depoimento-1.jpg",
      estrelas: 5,
    },
    {
      id: 2,
      nome: "Lucas Ferreira",
      resultado: "Performance na Corrida",
      texto:
        "Como corredor, precisava de um plano nutricional individualizado. A Ellen entendeu meus objetivos e criou estratégias que funcionam na prática.",
      avatar: "images/depoimentos/depoimento-2.jpg",
      estrelas: 5,
    },
    {
      id: 3,
      nome: "Juliana Costa",
      resultado: "Emagrecimento - Online",
      texto:
        "Atendimento online super completo! Mesmo morando em outro estado, tenho todo o acompanhamento e suporte que preciso entre as consultas.",
      avatar: "images/depoimentos/depoimento-3.jpg",
      estrelas: 5,
    },
  ],

  // =====================================================
  // AVATARES DO SOCIAL PROOF (Hero Section)
  // =====================================================

  socialProof: {
    avatares: [
      "images/depoimentos/avatar-1.png",
      "images/depoimentos/avatar-2.png",
      "images/depoimentos/avatar-3.png",
    ],
    texto: function () {
      return `<strong>${CONFIG.estatisticas.totalPacientesFormatado} pessoas</strong> já alcançaram seus objetivos com acompanhamento personalizado`;
    },
  },

  // =====================================================
  // CONTEÚDOS E MATERIAIS
  // =====================================================

  materiais: {
    ebookOuGuia: {
      titulo: "Guia: Alimentação para Corredores",
      link: "#", // Link será adicionado quando houver material disponível
    },
  },

  // =====================================================
  // ASSETS (IMAGENS E LOGOS)
  // =====================================================

  assets: {
    logo: "images/logo/ellenpessoa-nutri.svg",
    favicon: {
      small: "images/icons/favicon-16x16.png",
      medium: "images/icons/favicon-32x32.png",
      apple: "images/icons/apple-touch-icon.png",
    },
    hero: {
      principal: "images/hero/ellen-pessoa-hero.jpg",
      sobre: "images/hero/ellen-pessoa-sobre.jpg",
    },
    cta: {
      imagem: "images/cta/ellen-pessoa-cta.jpg",
    },
    instagram: {
      placeholder: "images/icons/instagram-placeholder.jpg",
      totalPosts: 6,
    },
  },

  // =====================================================
  // TEXTOS DO SITE - REVISADOS
  // =====================================================

  textos: {
    hero: {
      titulo:
        "Comece hoje seu <span>acompanhamento nutricional</span> individualizado",
      subtitulo:
        "Conheça o formato de cuidado que vai além das consultas avulsas e te acompanha de perto em direção aos seus objetivos.",
    },
    sobre: {
      titulo: "Conheça a Ellen Pessoa",
      paragrafo1:
        "Meu trabalho é criar um planejamento nutricional individualizado que se adapta à sua rotina e aos seus objetivos. Seja emagrecimento ou performance esportiva, o foco é sempre em resultados reais e sustentáveis.",
      paragrafo2: function () {
        return `Com ${CONFIG.personal.anosExperiencia} anos de experiência e especialização em nutrição esportiva e obesidade, oferço acompanhamento próximo com suporte em tempo real entre as consultas. Esse diferencial promove mais adesão ao plano e, consequentemente, melhores resultados.`;
      },
      paragrafo3:
        "Atendo presencialmente em Palmas/TO e online para todo o Brasil, sempre com foco em criar estratégias práticas que cabem na sua vida.",
    },
    servicos: {
      titulo: "Como posso te ajudar",
      subtitulo:
        "Atendimento individualizado para emagrecimento, nutrição esportiva, saúde, melhora de hábitos e hipertrofia — com estratégias que se adaptam à sua rotina e objetivos.",
    },
    depoimentos: {
      titulo: "Resultados reais de quem confia no trabalho",
      subtitulo:
        "Transformações que acontecem com planejamento individualizado e acompanhamento de perto.",
    },
    instagram: {
      titulo: "Siga no Instagram",
      subtitulo:
        "Dicas sobre emagrecimento, nutrição esportiva e alimentação saudável.",
    },
    ctaFinal: {
      titulo: "Pronto para transformar seus resultados?",
      subtitulo:
        "Agende sua consulta e tenha acesso a um planejamento individualizado com suporte próximo em todas as etapas.",
      botao: "Agendar consulta no WhatsApp",
    },
    footer: {
      tagline:
        "Planejamento individualizado • Suporte em tempo real • Resultados consistentes",
      copyright: function () {
        const ano = new Date().getFullYear();
        return `© ${ano} Ellen Pessoa Nutricionista. Todos os direitos reservados.`;
      },
    },
  },

  // =====================================================
  // SEO - REVISADO
  // =====================================================

  seo: {
    titulo:
      "Ellen Pessoa | Nutricionista Palmas - Emagrecimento e Performance na Corrida",
    descricao:
      "Nutricionista especializada em emagrecimento e nutrição esportiva. Planejamento individualizado com acompanhamento próximo. Atendimento presencial em Palmas/TO e online.",
    keywords:
      "nutricionista palmas, nutricionista emagrecimento, nutrição para corredores, performance na corrida, nutricionista esportiva, nutricionista online, emagrecimento saudável",
    autor: "Ellen Pessoa",
    // Palavras-chave de foco (do questionário)
    keywordsPrincipais: [
      "nutricionista palmas",
      "nutricionista",
      "nutrição para corredores",
      "nutricionista emagrecimento",
      "performance na corrida",
      "nutricionista esportiva",
    ],
  },

  // =====================================================
  // SERVIÇOS - REVISADOS
  // =====================================================

  servicos: [
    {
      id: 1,
      titulo: "Emagrecimento",
      descricao:
        "Aqui não buscamos a dieta perfeita, mas uma dieta possível que faça sentido no seu dia a dia. O foco está em construir hábitos que facilitem a alimentação e sejam a base para manter os resultados no longo prazo.",
      icone:
        '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>',
    },
    {
      id: 2,
      titulo: "Nutrição para Corredores",
      descricao:
        "A nutrição é ajustada ao seu volume de treino, provas e rotina, com foco em melhorar rendimento, recuperação e saúde. Estratégias baseadas em ciência e orientações específicas para o seu nível de treinamento.",
      icone:
        '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z"/></svg>',
    },
    {
      id: 3,
      titulo: "Saúde e Tratamento de Doenças",
      descricao:
        "Plano alimentar individualizado para controle ou tratamento de condições como resistência à insulina, diabetes, dislipidemias, hipertensão e problemas gastrointestinais, com abordagem realista e mudanças graduais e sustentáveis.",
      icone:
        '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
    },
    {
      id: 4,
      titulo: "Melhora de Hábitos",
      descricao:
        "Ideal para quem quer construir uma relação mais equilibrada com a comida. O acompanhamento foca em educação alimentar, planejamento e criação de hábitos que promovem autonomia, consciência alimentar e resultados duradouros.",
      icone:
        '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/></svg>',
    },
    {
      id: 5,
      titulo: "Hipertrofia e Nutrição Esportiva",
      descricao:
        "Estratégias nutricionais alinhadas ao seu treino, rotina e nível de treinamento, com ajustes de calorias, distribuição de refeições e macronutrientes para maximizar resultados respeitando seu ritmo, saúde e constância.",
      icone:
        '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29l-1.43-1.43z"/></svg>',
    },
  ],

  // =====================================================
  // DIFERENCIAIS (NOVO)
  // =====================================================

  diferenciais: {
    principal:
      "Planejamento individualizado com acompanhamento próximo e suporte em tempo real entre as consultas",
    lista: [
      "Planejamento 100% individualizado para seu objetivo e rotina",
      "Acompanhamento próximo entre consultas",
      "Suporte em tempo real para dúvidas e ajustes",
      "Estratégias práticas que promovem adesão",
      "Atendimento presencial em Palmas/TO e online",
    ],
  },

  // =====================================================
  // PÚBLICO-ALVO (NOVO - baseado no questionário)
  // =====================================================

  publicoAlvo: {
    principal: "Mulheres e homens de 20 a 40 anos",
    secundario: "Também atendo pessoas de 18 a 20 anos e acima de 40 anos",
    descricao:
      "Pessoas que buscam emagrecimento saudável ou melhorar performance esportiva (especialmente corrida)",
  },
};

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

CONFIG.getWhatsAppLink = function (mensagem = "") {
  if (mensagem) {
    return this.contato.telefone.whatsappComMensagem(mensagem);
  }
  return this.contato.telefone.whatsappLink();
};

CONFIG.getCRNCompleto = function () {
  return this.personal.crn.completo();
};

CONFIG.getLocalizacao = function () {
  return this.contato.localizacao.completo();
};

CONFIG.getInstagramLink = function () {
  return this.urls.instagram.url();
};

CONFIG.validar = function () {
  const camposPendentes = [];

  const verificarObjeto = (obj, caminho = "") => {
    for (const key in obj) {
      const valor = obj[key];
      const caminhoAtual = caminho ? `${caminho}.${key}` : key;

      if (typeof valor === "string" && valor.includes("[PREENCHER")) {
        camposPendentes.push(caminhoAtual);
      } else if (
        typeof valor === "object" &&
        valor !== null &&
        typeof valor.then !== "function"
      ) {
        verificarObjeto(valor, caminhoAtual);
      }
    }
  };

  verificarObjeto(this);

  if (camposPendentes.length > 0) {
    console.warn("⚠️ Campos pendentes de preenchimento:");
    camposPendentes.forEach((campo) => console.warn(`   - ${campo}`));
    return false;
  }

  console.log("✅ Todas as configurações foram preenchidas!");
  return true;
};

// =====================================================
// EXPORTAR CONFIGURAÇÕES
// =====================================================

if (typeof window !== "undefined") {
  window.CONFIG = CONFIG;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
}
