// =====================================================
// ELLEN PESSOA NUTRICIONISTA — CONFIGURAÇÕES TIPADAS
// =====================================================

export const config = {
  personal: {
    nome: "Ellen Pessoa",
    profissao: "Nutricionista",
    crn: {
      numero: "23095",
      completo: () => "CRN1 23095",
    },
    especializacao: "Nutrição Esportiva e Obesidade",
    anosExperiencia: "3",
  },

  contato: {
    telefone: {
      numero: "63999437922",
      formatado: "(63) 99943-7922",
      whatsappLink: () => "https://wa.me/5563999437922",
      whatsappComMensagem: (
        mensagem = "Olá! Gostaria de agendar uma consulta.",
      ) => `https://wa.me/5563999437922?text=${encodeURIComponent(mensagem)}`,
    },
    email: "ellenp.nutri@gmail.com",
    localizacao: {
      cidade: "Palmas",
      estado: "TO",
      completo: () => "Palmas/TO",
      atendimento: "Presencial e Online",
    },
  },

  urls: {
    site: "https://ellenpessoanutri.com.br",
    instagram: {
      perfil: "ellenpessoa.nutri",
      url: () => "https://instagram.com/ellenpessoa.nutri",
    },
  },

  estatisticas: {
    totalPacientes: 500,
    totalPacientesFormatado: "+500",
  },

  seo: {
    titulo:
      "Ellen Pessoa | Nutricionista Palmas - Emagrecimento e Performance na Corrida",
    descricao:
      "Nutricionista especializada em emagrecimento e nutrição esportiva. Planejamento individualizado com acompanhamento próximo. Atendimento presencial em Palmas/TO e online.",
  },

  textos: {
    hero: {
      titulo: "Comece hoje seu",
      tituloDestaque: "acompanhamento nutricional",
      tituloFim: "individualizado",
      subtitulo:
        "Conheça o formato de cuidado que <strong>vai além das consultas avulsas</strong> e <strong>te acompanha de perto</strong> em direção aos seus objetivos.",
    },
    sobre: {
      titulo: "Conheça a Ellen Pessoa",
      paragrafo1:
        "<strong>Comer melhor é viver melhor.</strong> Vejo a nutrição como um pilar de uma vida bem-sucedida. No cuidado de pacientes, acredito no trabalho em conjunto e guiado em tempo real, com comunicação, direcionamento e feedbacks constantes.",
      paragrafo2:
        "Evoluir no seu planejamento e te fazer atingir seus objetivos envolve <strong>respeito aos seus valores e preferências</strong>, esforço direcionado e comunicação entre profissional e paciente.",
      paragrafo3: "O formato de acompanhamento é baseado nesses pilares.",
    },
    servicos: {
      titulo: "Como posso te ajudar",
      subtitulo:
        "Seja qual for o seu ponto de partida, o plano é construído pra caber na sua rotina, com acompanhamento de perto e ajustes sempre que precisar.",
    },
    comoFunciona: {
      titulo: "Entenda como funciona",
      subtitulo:
        "Um acompanhamento próximo, do primeiro contato até os resultados.",
    },
    planos: {
      titulo: "Acompanhamento nutricional",
      subtitulo:
        "Escolha o formato que melhor se encaixa na sua rotina e objetivos.",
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
      titulo: "Dê o primeiro passo!",
      subtitulo:
        "Entre em contato para me contar dos seus objetivos e agende sua consulta.",
      botao: "Agendar consulta no WhatsApp",
    },
    footer: {
      tagline:
        "Planejamento individualizado • Suporte em tempo real • Resultados consistentes",
    },
  },

  credentials: [
    { icone: "icon-crn", texto: "CRN/1 23095" },
    { icone: "icon-graduation", texto: "Graduada em Nutrição pela UFT" },
    {
      icone: "icon-verified",
      texto: "Especialista em Nutrição Esportiva e Obesidade pela USP",
    },
    { icone: "icon-person", texto: "Antropometrista certificada pelo ISAK" },
  ],

  servicos: [
    {
      id: 1,
      titulo: "Emagrecimento",
      descricao:
        "Aqui não buscamos a dieta perfeita, mas uma dieta possível que faça sentido no seu dia a dia. O foco está em construir hábitos que facilitem a alimentação e sejam a base para manter os resultados no longo prazo.",
      icone: "icon-check-circle",
    },
    {
      id: 2,
      titulo: "Nutrição para corredores",
      descricao:
        "A nutrição é ajustada ao seu volume de treino, provas e rotina, com foco em melhorar rendimento, recuperação e saúde. Estratégias baseadas em ciência e orientações específicas para o seu nível de treinamento.",
      icone: "icon-runner",
    },
    {
      id: 3,
      titulo: "Saúde e tratamento de doenças",
      descricao:
        "Plano alimentar individualizado para controle ou tratamento de condições como resistência à insulina, diabetes, dislipidemias, hipertensão e problemas gastrointestinais, com abordagem realista e mudanças graduais e sustentáveis.",
      icone: "icon-heart",
    },
    {
      id: 4,
      titulo: "Melhora de hábitos",
      descricao:
        "Ideal para quem quer construir uma relação mais equilibrada com a comida. O acompanhamento foca em educação alimentar, planejamento e criação de hábitos que promovem autonomia, consciência alimentar e resultados duradouros.",
      icone: "icon-lightbulb",
    },
    {
      id: 5,
      titulo: "Hipertrofia e nutrição esportiva",
      descricao:
        "Estratégias nutricionais alinhadas ao seu treino, rotina e nível de treinamento, com ajustes de calorias, distribuição de refeições e macronutrientes para maximizar resultados respeitando seu ritmo, saúde e constância.",
      icone: "icon-barbell",
    },
  ],

  passos: [
    {
      numero: 1,
      titulo: "Atendimento presencial ou online",
      textos: [
        "É aqui que conversamos para entender sua rotina, contexto, objetivos, preferências e prioridades. Essa etapa é fundamental para montar seu <strong>planejamento individualizado</strong> e tem duração média de 1h a 1h30.",
      ],
      modalidades: [
        {
          tag: "Presencial — Palmas/TO",
          descricao:
            "A avaliação física segue a metodologia internacional da ISAK (International Society for the Advancement of Kinanthropometry), com dados de composição corporal como massa muscular, percentual de gordura e circunferência da cintura.",
          descricaoCompacta:
            "Avaliação física pelo método ISAK, com medidas de composição corporal.",
        },
        {
          tag: "Online — qualquer lugar do mundo",
          descricao:
            "O atendimento acontece via Google Meet. A avaliação física é feita por coleta de dados como peso, altura e medidas de circunferência, com instruções ao final do atendimento. Também é possível trabalhar com fotos padronizadas, caso se sinta confortável.",
          descricaoCompacta:
            "Atendimento via Google Meet, com coleta de medidas guiada e fotos padronizadas opcionais.",
        },
      ],
    },
    {
      numero: 2,
      titulo: "Planejamento nutricional",
      textos: [
        "Com todas as informações em mãos, monto seu planejamento levando em conta sua rotina, preferências e objetivos. Na entrega, explico como o plano foi estruturado.",
        "Se fizer sentido com o seu objetivo, a dieta é entregue junto com plano de metas e/ou plano de suplementação.",
        "O planejamento é entregue pelo aplicativo <strong>exclusivo para pacientes</strong> ou em PDF via WhatsApp — <strong>você escolhe o formato</strong>.",
      ],
    },
    {
      numero: 3,
      titulo: "Pós-atendimento e acompanhamento",
      textos: [] as string[],
      subItens: [
        {
          titulo: "Suporte diário",
          badge: "Exclusivo do acompanhamento",
          descricao:
            "Fico <strong>diariamente disponível</strong> para resolver dúvidas, atualizar o planejamento e a dieta quando concluirmos juntos que faz sentido para a sua evolução.",
        },
        {
          titulo: "Checkin semanal",
          descricao:
            "Utilizamos uma plataforma dedicada para acompanhar seu progresso e conversamos semanalmente sobre sua evolução e planejamento. Para os acompanhamentos trimestral e semestral, as consultas seguintes são marcadas em intervalos de 30 a 40 dias.",
        },
      ],
    },
  ],

  planos: [
    {
      id: "mensal",
      nome: "Mensal",
      resumo: "1 consulta + 30 dias de acompanhamento",
      featured: false,
      cor: "mensal",
      features: [
        { icone: "icon-whatsapp-brown", texto: "Suporte diário por WhatsApp" },
        {
          icone: "icon-check-circle",
          texto: "Ajustes ilimitados no planejamento e dieta",
        },
        {
          icone: "icon-list",
          texto: "Pagamento via PIX ou no Cartão de Crédito em até 1x",
        },
      ],
      whatsappMsg:
        "Olá! Gostaria de saber mais sobre o Plano Mensal de acompanhamento.",
    },
    {
      id: "trimestral",
      nome: "Trimestral",
      resumo: "3 consultas + 90 dias de acompanhamento",
      featured: true,
      cor: "trimestral",
      features: [
        { icone: "icon-whatsapp-brown", texto: "Suporte diário por WhatsApp" },
        {
          icone: "icon-check-circle",
          texto: "Ajustes ilimitados no planejamento e dieta",
        },
        {
          icone: "icon-list",
          texto: "Pagamento via PIX ou no Cartão de Crédito em até 3x",
        },
      ],
      whatsappMsg:
        "Olá! Gostaria de saber mais sobre o Plano Trimestral de acompanhamento.",
    },
    {
      id: "semestral",
      nome: "Semestral",
      resumo: "5 consultas + 180 dias de acompanhamento",
      featured: false,
      cor: "semestral",
      features: [
        { icone: "icon-whatsapp-brown", texto: "Suporte diário por WhatsApp" },
        {
          icone: "icon-check-circle",
          texto: "Ajustes ilimitados no planejamento e dieta",
        },
        {
          icone: "icon-list",
          texto: "Pagamento via PIX ou no Cartão de Crédito em até 6x",
        },
      ],
      whatsappMsg:
        "Olá! Gostaria de saber mais sobre o Plano Semestral de acompanhamento.",
    },
  ],

  depoimentos: [
    {
      id: 1,
      nome: "Luara O.",
      texto:
        "Consultar com a Ellen <strong>foi libertador</strong>.<br/>Ela me ajudou muito a quebrar vários padrões de crenças e medos que eu tinha em relação à alimentação.<br/>Com muita técnica e paciência ela conseguiu refletir a minha realidade na minha dieta. Hoje consigo comer bem, sem tanto medo, <strong>alcançar meus objetivos</strong> e ainda dar conta da minha rotina maluca.",
      inicial: "L",
      cor: "1",
    },
    {
      id: 2,
      nome: "Andreia F.",
      texto:
        "Ser paciente da Ellen foi <strong>uma das melhores decisões que tomei</strong>.<br/>Cuidar da alimentação, organizar a rotina e buscar mais qualidade de vida sempre pareceram desafios cansativos e chatos, mas com um acompanhamento baseado na escuta e na personalização, <strong>tudo se tornou mais possível e equilibrado</strong>.<br/>Como o atendimento é humano, acolhedor e pensado de acordo com a minha realidade. Mesmo sabendo que disciplina e foco fazem parte do processo, a forma como a Ellen conduz o acompanhamento torna tudo mais leve e com <strong>metas e resultados reais</strong>.",
      inicial: "A",
      cor: "2",
    },
    {
      id: 3,
      nome: "Lourranny P.",
      texto:
        "Sempre soube que uma alimentação saudável era importante para a saúde, mas foi somente com o acompanhamento da Ellen, testando alternativas e adaptando sempre o plano para a minha necessidade, que aprendi o quanto <strong>a alimentação impacta em tudo na minha vida</strong>.<br/>Desde a minha energia para o dia a dia e a performance nas atividades físicas até a minha produtividade no trabalho, concentração e humor.<br/>Além disso, aprendi a ser mais organizada na minha vida como um todo, porque passei a organizar melhor a minha alimentação.<br/>Aos pouquinhos, foi realmente <strong>uma mudança de vida!</strong>",
      inicial: "L",
      cor: "3",
    },
  ],

  instagramPosts: [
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
};

// Helper functions
export const imgSrc = (path: string) =>
  `https://guibianchini.github.io/ellen-nutri-2026-temp/${path}`;

export const getWhatsAppLink = (mensagem?: string) =>
  mensagem
    ? config.contato.telefone.whatsappComMensagem(mensagem)
    : config.contato.telefone.whatsappLink();

export const getInstagramUrl = () => config.urls.instagram.url();
