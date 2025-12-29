/* =====================================================
   ELLEN PESSOA NUTRICIONISTA - CONFIGURAÇÕES
   Arquivo: config.js
   Descrição: Configurações centralizadas do site
   ===================================================== */

/**
 * IMPORTANTE: Preencha todos os campos marcados com [PREENCHER]
 * Este arquivo centraliza todas as informações do site para facilitar
 * a manutenção e atualização dos dados.
 */

const CONFIG = {
  
  // =====================================================
  // INFORMAÇÕES PESSOAIS E PROFISSIONAIS
  // =====================================================
  
  personal: {
    nome: 'Ellen Pessoa',
    profissao: 'Nutricionista',
    crn: {
      numero: '23095',
      regiao: 'P',
      completo: function() {
        return `CRN1 ${this.numero}/${this.regiao}`;
      }
    },
    especializacao: 'Nutrição Esportiva e Obesidade',
    anosExperiencia: '3',
  },
  
  // =====================================================
  // CONTATO
  // =====================================================
  
  contato: {
    telefone: {
      numero: '63999437922',
      formatado: '(63) 99943-7922',
      whatsappLink: function() {
        return `https://wa.me/55${this.numero}`;
      },
      whatsappComMensagem: function(mensagem = 'Olá! Gostaria de agendar uma consulta.') {
        return `https://wa.me/55${this.numero}?text=${encodeURIComponent(mensagem)}`;
      }
    },
    email: 'ellenp.nutri@gmail.com',
    localizacao: {
      cidade: 'Palmas',
      estado: 'TO',
      completo: function() {
        return `${this.cidade}/${this.estado}`;
      }
    }
  },
  
  // =====================================================
  // URLs E REDES SOCIAIS
  // =====================================================
  
  urls: {
    site: 'https://ellenpessoanutri.com.br',
    instagram: {
      perfil: 'ellenpessoa.nutri',
      url: function() {
        return `https://instagram.com/${this.perfil}`;
      },
      // Posts do Instagram para embed
      // Para obter a URL: Abra o post no Instagram > Clique em "..." > "Copiar link"
      // Suporta posts normais (/p/), reels (/reel/) e IGTV (/tv/)
      posts: [
        {
          id: 1,
          url: 'https://www.instagram.com/ellenpessoa.nutri/p/DRCM-IojR2n/',
          descricao: 'Post sobre alimentação saudável'
        },
        {
          id: 2,
          url: 'https://www.instagram.com/ellenpessoa.nutri/p/DRCM-IojR2n/',
          descricao: 'Dica de nutrição'
        },
        {
          id: 3,
          url: 'https://www.instagram.com/ellenpessoa.nutri/p/DRCM-IojR2n/',
          descricao: 'Receita fitness'
        }
      ]
    },
    imagemCompartilhamento: 'images/hero/ellen-pessoa-hero.jpg',
  },
  
  // =====================================================
  // ESTATÍSTICAS E NÚMEROS
  // =====================================================
  
  estatisticas: {
    totalPacientes: 500,
    totalPacientesFormatado: '+500',
  },
  
  // =====================================================
  // DEPOIMENTOS
  // =====================================================
  
  depoimentos: [
    {
      id: 1,
      nome: 'Maria Silva',
      resultado: 'Perdeu 12kg em 6 meses',
      texto: 'A Ellen mudou minha relação com a comida. Perdi 12kg sem passar fome e aprendi a comer de forma consciente. Recomendo demais!',
      avatar: 'images/depoimentos/depoimento-1.jpg',
      estrelas: 5
    },
    {
      id: 2,
      nome: 'Ana Costa',
      resultado: 'Reeducação alimentar',
      texto: 'Finalmente um plano que cabe na minha rotina corrida! A Ellen entende que cada pessoa é única e isso faz toda diferença.',
      avatar: 'images/depoimentos/depoimento-2.jpg',
      estrelas: 5
    },
    {
      id: 3,
      nome: 'Juliana Mendes',
      resultado: 'Perdeu 8kg - Online',
      texto: 'Consulta online super prática! Mesmo morando longe, tenho todo o suporte que preciso. Resultados incríveis!',
      avatar: 'images/depoimentos/depoimento-3.jpg',
      estrelas: 5
    }
  ],
  
  // =====================================================
  // AVATARES DO SOCIAL PROOF (Hero Section)
  // =====================================================
  
  socialProof: {
    avatares: [
      'images/depoimentos/avatar-1.png',
      'images/depoimentos/avatar-2.png',
      'images/depoimentos/avatar-3.png'
    ],
    texto: function() {
      return `<strong>${CONFIG.estatisticas.totalPacientesFormatado} pacientes</strong> já transformaram sua relação com a comida`;
    }
  },
  
  // =====================================================
  // CONTEÚDOS E MATERIAIS
  // =====================================================
  
  materiais: {
    ebookOuGuia: {
      titulo: '[PREENCHER - Ex: E-book Gratuito: 10 Dicas para Emagrecer]',
      link: '[PREENCHER - URL do material]'
    }
  },
  
  // =====================================================
  // ASSETS (IMAGENS E LOGOS)
  // =====================================================
  
  assets: {
    logo: 'images/logo/ellenpessoa-nutri.svg',
    favicon: {
      small: 'images/icons/favicon-16x16.png',
      medium: 'images/icons/favicon-32x32.png',
      apple: 'images/icons/apple-touch-icon.png'
    },
    hero: {
      principal: 'images/hero/ellen-pessoa-hero.jpg',
      sobre: 'images/hero/ellen-pessoa-sobre.jpg'
    },
    cta: {
      imagem: 'images/cta/ellen-pessoa-cta.jpg'
    },
    instagram: {
      placeholder: 'images/icons/instagram-placeholder.jpg',
      totalPosts: 6 // Quantos posts do Instagram mostrar
    }
  },
  
  // =====================================================
  // TEXTOS DO SITE
  // =====================================================
  
  textos: {
    hero: {
      titulo: 'Emagrecimento saudável com um plano que <span>cabe na sua vida.</span>',
      subtitulo: 'Reeducação alimentar e acompanhamento com estratégia prática, para você ter resultados duradouros sem dietas restritivas.'
    },
    sobre: {
      titulo: 'Conheça a Ellen Pessoa',
      paragrafo1: 'Meu trabalho é te ajudar a construir uma rotina alimentar possível de manter — com leveza, clareza e estratégia. Acredito que alimentação saudável não precisa ser complicada nem restritiva.',
      paragrafo2: function() {
        return `Com mais de ${CONFIG.personal.anosExperiencia} anos de experiência em nutrição clínica, meu foco é criar planos alimentares que se adaptem à sua realidade, respeitando suas preferências e rotina.`;
      }
    },
    servicos: {
      titulo: 'Como posso te ajudar',
      subtitulo: 'Serviços pensados para diferentes objetivos — sempre com um plano realista e personalizado para você.'
    },
    depoimentos: {
      titulo: 'O que dizem minhas pacientes',
      subtitulo: 'Histórias reais de transformação e resultados duradouros.'
    },
    instagram: {
      titulo: 'Acompanhe no Instagram',
      subtitulo: 'Dicas, receitas e conteúdo sobre alimentação saudável.'
    },
    ctaFinal: {
      titulo: 'Pronta para transformar sua alimentação?',
      subtitulo: 'Agende sua consulta e dê o primeiro passo para uma vida mais saudável e equilibrada.',
      botao: 'Agendar consulta no WhatsApp'
    },
    footer: {
      tagline: 'Nutrição com estratégia e leveza para resultados que duram.',
      copyright: function() {
        const ano = new Date().getFullYear();
        return `© ${ano} Ellen Pessoa Nutricionista. Todos os direitos reservados.`;
      }
    }
  },
  
  // =====================================================
  // SEO
  // =====================================================
  
  seo: {
    titulo: 'Ellen Pessoa | Nutricionista - Emagrecimento Saudável',
    descricao: 'Nutricionista Ellen Pessoa - Emagrecimento saudável com reeducação alimentar e acompanhamento personalizado. Resultados duradouros sem dietas restritivas.',
    keywords: 'nutricionista, emagrecimento, reeducação alimentar, dieta, nutrição, saúde, Ellen Pessoa',
    autor: 'Ellen Pessoa'
  },
  
  // =====================================================
  // SERVIÇOS
  // =====================================================
  
  servicos: [
    {
      id: 1,
      titulo: 'Emagrecimento',
      descricao: 'Plano alimentar focado em perda de peso saudável e sustentável, sem dietas da moda ou restrições extremas.',
      icone: '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>'
    },
    {
      id: 2,
      titulo: 'Reeducação Alimentar',
      descricao: 'Transforme sua relação com a comida. Aprenda a fazer escolhas conscientes que duram a vida toda.',
      icone: '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/></svg>'
    },
    {
      id: 3,
      titulo: 'Acompanhamento Contínuo',
      descricao: 'Suporte constante para ajustar seu plano conforme sua evolução e mudanças na rotina.',
      icone: '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>'
    },
    {
      id: 4,
      titulo: 'Consulta Online',
      descricao: 'Atendimento de qualidade onde você estiver. Consultas por videochamada com toda praticidade.',
      icone: '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4zM14 13h-3v3H9v-3H6v-2h3V8h2v3h3v2z"/></svg>'
    }
  ]
  
};

// =====================================================
// FUNÇÕES AUXILIARES
// =====================================================

/**
 * Retorna o link do WhatsApp formatado
 */
CONFIG.getWhatsAppLink = function(mensagem = '') {
  if (mensagem) {
    return this.contato.telefone.whatsappComMensagem(mensagem);
  }
  return this.contato.telefone.whatsappLink();
};

/**
 * Retorna o CRN completo formatado
 */
CONFIG.getCRNCompleto = function() {
  return this.personal.crn.completo();
};

/**
 * Retorna a localização completa
 */
CONFIG.getLocalizacao = function() {
  return this.contato.localizacao.completo();
};

/**
 * Retorna o link do Instagram
 */
CONFIG.getInstagramLink = function() {
  return this.urls.instagram.url();
};

/**
 * Valida se todas as configurações obrigatórias foram preenchidas
 */
CONFIG.validar = function() {
  const camposPendentes = [];
  
  // Verifica campos que ainda têm [PREENCHER]
  const verificarObjeto = (obj, caminho = '') => {
    for (const key in obj) {
      const valor = obj[key];
      const caminhoAtual = caminho ? `${caminho}.${key}` : key;
      
      if (typeof valor === 'string' && valor.includes('[PREENCHER')) {
        camposPendentes.push(caminhoAtual);
      } else if (typeof valor === 'object' && valor !== null && typeof valor.then !== 'function') {
        verificarObjeto(valor, caminhoAtual);
      }
    }
  };
  
  verificarObjeto(this);
  
  if (camposPendentes.length > 0) {
    console.warn('⚠️ Campos pendentes de preenchimento:');
    camposPendentes.forEach(campo => console.warn(`   - ${campo}`));
    return false;
  }
  
  console.log('✅ Todas as configurações foram preenchidas!');
  return true;
};

// =====================================================
// EXPORTAR CONFIGURAÇÕES
// =====================================================

// Para uso no navegador
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}

// Para uso em Node.js (se necessário)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
