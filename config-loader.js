/* =====================================================
   ELLEN PESSOA NUTRICIONISTA - CONFIG LOADER
   Arquivo: config-loader.js
   Descrição: Carrega e aplica as configurações no HTML
   ===================================================== */

/**
 * Este script deve ser carregado APÓS config.js e ANTES de script.js
 * Ele aplica automaticamente as configurações do CONFIG no HTML
 */

(function() {
  'use strict';
  
  // Aguarda o DOM carregar
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
  } else {
    inicializar();
  }
  
  function inicializar() {
    
    // Verifica se CONFIG está disponível
    if (typeof CONFIG === 'undefined') {
      console.error('❌ CONFIG não encontrado! Certifique-se de carregar config.js antes deste script.');
      return;
    }
    
    console.log('🔧 Carregando configurações...');
    
    // Aplica configurações
    aplicarMetaTags();
    aplicarLinks();
    aplicarTextos();
    aplicarImagens();
    aplicarServicos();
    aplicarDepoimentos();
    aplicarInstagramGrid();
    
    // Valida configurações
    CONFIG.validar();
    
    console.log('✅ Configurações aplicadas com sucesso!');
  }
  
  // =====================================================
  // META TAGS
  // =====================================================
  
  function aplicarMetaTags() {
    // Título da página
    document.title = CONFIG.seo.titulo;
    
    // Meta description
    setMetaTag('name', 'description', CONFIG.seo.descricao);
    setMetaTag('name', 'keywords', CONFIG.seo.keywords);
    setMetaTag('name', 'author', CONFIG.seo.autor);
    
    // Open Graph
    setMetaTag('property', 'og:url', CONFIG.urls.site);
    setMetaTag('property', 'og:title', CONFIG.seo.titulo);
    setMetaTag('property', 'og:description', CONFIG.seo.descricao);
    setMetaTag('property', 'og:image', CONFIG.urls.site + '/' + CONFIG.urls.imagemCompartilhamento);
    
    // Twitter
    setMetaTag('name', 'twitter:url', CONFIG.urls.site);
    setMetaTag('name', 'twitter:title', CONFIG.seo.titulo);
    setMetaTag('name', 'twitter:description', CONFIG.seo.descricao);
    setMetaTag('name', 'twitter:image', CONFIG.urls.site + '/' + CONFIG.urls.imagemCompartilhamento);
    
    // Canonical
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.href = CONFIG.urls.site;
    }
  }
  
  function setMetaTag(atributo, valor, conteudo) {
    const meta = document.querySelector(`meta[${atributo}="${valor}"]`);
    if (meta) {
      meta.content = conteudo;
    }
  }
  
  // =====================================================
  // LINKS (WhatsApp, Instagram, etc)
  // =====================================================
  
  function aplicarLinks() {
    // Links do WhatsApp
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
      const textoAtual = link.textContent.trim();
      
      // Determina a mensagem baseada no texto do link
      let mensagem = '';
      if (textoAtual.toLowerCase().includes('agendar')) {
        mensagem = 'Olá! Gostaria de agendar uma consulta.';
      }
      
      link.href = CONFIG.getWhatsAppLink(mensagem);
    });
    
    // Links do Instagram
    const instagramLinks = document.querySelectorAll('a[href*="instagram.com"]');
    instagramLinks.forEach(link => {
      link.href = CONFIG.getInstagramLink();
    });
    
    // Atualiza texto do botão do Instagram
    const btnInstagram = document.querySelector('a[href*="instagram.com"].btn');
    if (btnInstagram && CONFIG.urls.instagram.perfil && !CONFIG.urls.instagram.perfil.includes('[PREENCHER]')) {
      btnInstagram.textContent = `Seguir @${CONFIG.urls.instagram.perfil}`;
    }
  }
  
  // =====================================================
  // TEXTOS (CRN, Telefone, Email, etc)
  // =====================================================
  
  function aplicarTextos() {
    // Usa data-config para preencher campos específicos
    const elementosConfig = document.querySelectorAll('[data-config]');
    
    elementosConfig.forEach(el => {
      const config = el.getAttribute('data-config');
      
      switch(config) {
        // =====================================================
        // DADOS PESSOAIS
        // =====================================================
        case 'nome':
          el.textContent = CONFIG.personal.nome;
          break;
          
        case 'profissao':
          el.textContent = CONFIG.personal.profissao;
          break;
          
        case 'crn':
        case 'crn-footer':
        case 'crn-links':
          el.textContent = CONFIG.getCRNCompleto();
          break;
          
        case 'especializacao':
          if (!CONFIG.personal.especializacao.includes('[PREENCHER]')) {
            el.textContent = `Especialista em ${CONFIG.personal.especializacao}`;
          }
          break;
        
        // =====================================================
        // HERO SECTION
        // =====================================================
        case 'hero-titulo':
          el.innerHTML = CONFIG.textos.hero.titulo;
          break;
          
        case 'hero-subtitulo':
          el.textContent = CONFIG.textos.hero.subtitulo;
          break;
        
        // =====================================================
        // SOBRE SECTION
        // =====================================================
        case 'sobre-titulo':
          el.textContent = CONFIG.textos.sobre.titulo;
          break;
          
        case 'sobre-paragrafo1':
          el.textContent = CONFIG.textos.sobre.paragrafo1;
          break;
          
        case 'sobre-experiencia':
          if (!CONFIG.personal.anosExperiencia.toString().includes('[PREENCHER]')) {
            el.textContent = CONFIG.textos.sobre.paragrafo2();
          }
          break;
          
        // =====================================================
        // SOCIAL PROOF
        // =====================================================
        case 'social-proof-text':
          el.innerHTML = CONFIG.socialProof.texto();
          break;
          
        case 'total-pacientes':
          el.textContent = `${CONFIG.estatisticas.totalPacientesFormatado} pacientes atendidos`;
          break;
        
        // =====================================================
        // CONTATO
        // =====================================================
        case 'telefone':
          if (!CONFIG.contato.telefone.formatado.includes('[PREENCHER]')) {
            el.textContent = CONFIG.contato.telefone.formatado;
          }
          break;
          
        case 'email':
          if (!CONFIG.contato.email.includes('[PREENCHER]')) {
            el.textContent = CONFIG.contato.email;
          }
          break;
          
        case 'localizacao':
          if (!CONFIG.contato.localizacao.cidade.includes('[PREENCHER]')) {
            el.textContent = CONFIG.getLocalizacao();
          }
          break;
        
        // =====================================================
        // MATERIAIS
        // =====================================================
        case 'material-titulo':
          if (!CONFIG.materiais.ebookOuGuia.titulo.includes('[PREENCHER]')) {
            el.textContent = CONFIG.materiais.ebookOuGuia.titulo;
          }
          break;
          
        case 'material-link':
          if (!CONFIG.materiais.ebookOuGuia.link.includes('[PREENCHER]')) {
            el.href = CONFIG.materiais.ebookOuGuia.link;
          }
          break;
        
        // =====================================================
        // FOOTER
        // =====================================================
        case 'footer-tagline':
          el.textContent = CONFIG.textos.footer.tagline;
          break;
          
        case 'copyright':
          el.textContent = CONFIG.textos.footer.copyright();
          break;
        
        // =====================================================
        // HEADERS DAS SEÇÕES
        // =====================================================
        case 'servicos-titulo':
          el.textContent = CONFIG.textos.servicos.titulo;
          break;
          
        case 'servicos-subtitulo':
          el.textContent = CONFIG.textos.servicos.subtitulo;
          break;
          
        case 'depoimentos-titulo':
          el.textContent = CONFIG.textos.depoimentos.titulo;
          break;
          
        case 'depoimentos-subtitulo':
          el.textContent = CONFIG.textos.depoimentos.subtitulo;
          break;
          
        case 'instagram-titulo':
          el.textContent = CONFIG.textos.instagram.titulo;
          break;
          
        case 'instagram-subtitulo':
          el.textContent = CONFIG.textos.instagram.subtitulo;
          break;
        
        // =====================================================
        // CTA FINAL
        // =====================================================
        case 'cta-titulo':
          el.textContent = CONFIG.textos.ctaFinal.titulo;
          break;
          
        case 'cta-subtitulo':
          el.textContent = CONFIG.textos.ctaFinal.subtitulo;
          break;
      }
    });
  }
  
  // =====================================================
  // IMAGENS
  // =====================================================
  
  function aplicarImagens() {
    // Processa imagens com data-config
    const imagensConfig = document.querySelectorAll('img[data-config]');
    
    imagensConfig.forEach(img => {
      const config = img.getAttribute('data-config');
      
      switch(config) {
        case 'logo':
          if (CONFIG.assets.logo) {
            img.src = CONFIG.assets.logo;
          }
          break;
          
        case 'hero-imagem':
          if (CONFIG.assets.hero && CONFIG.assets.hero.principal) {
            img.src = CONFIG.assets.hero.principal;
          }
          break;
          
        case 'sobre-imagem':
          if (CONFIG.assets.hero && CONFIG.assets.hero.sobre) {
            img.src = CONFIG.assets.hero.sobre;
          }
          break;
          
        case 'imagem-cta':
          if (CONFIG.assets.cta && CONFIG.assets.cta.imagem) {
            img.src = CONFIG.assets.cta.imagem;
          }
          break;
      }
    });
    
    // Imagem do CTA (fallback para seletor direto)
    const ctaImg = document.querySelector('.cta-final__img');
    if (ctaImg && CONFIG.assets.cta && CONFIG.assets.cta.imagem) {
      ctaImg.src = CONFIG.assets.cta.imagem;
    }
    
    // Avatares do social proof
    const avatares = document.querySelectorAll('.hero__avatar');
    avatares.forEach((avatar, index) => {
      if (CONFIG.socialProof.avatares[index]) {
        avatar.src = CONFIG.socialProof.avatares[index];
      }
    });
  }
  
  // =====================================================
  // SERVIÇOS
  // =====================================================
  
  function aplicarServicos() {
    const servicosGrid = document.querySelector('[data-config="servicos-grid"]');
    
    if (!servicosGrid || !CONFIG.servicos || CONFIG.servicos.length === 0) {
      return;
    }
    
    // Gera os cards de serviços dinamicamente
    let html = '';
    
    CONFIG.servicos.forEach(servico => {
      html += `
        <article class="servico-card glass reveal">
          <div class="servico-card__icon">
            ${servico.icone}
          </div>
          <h3 class="servico-card__title">${servico.titulo}</h3>
          <p class="servico-card__description">
            ${servico.descricao}
          </p>
        </article>
      `;
    });
    
    servicosGrid.innerHTML = html;
    
    console.log('🛠️ Serviços: ' + CONFIG.servicos.length + ' carregados');
  }
  
  // =====================================================
  // DEPOIMENTOS
  // =====================================================
  
  function aplicarDepoimentos() {
    const depoimentosGrid = document.querySelector('[data-config="depoimentos-grid"]');
    
    if (!depoimentosGrid || !CONFIG.depoimentos || CONFIG.depoimentos.length === 0) {
      return;
    }
    
    // Gera os cards de depoimentos dinamicamente
    let html = '';
    
    CONFIG.depoimentos.forEach(depoimento => {
      // Gera as estrelas
      const estrelas = gerarEstrelas(depoimento.estrelas || 5);
      
      html += `
        <article class="depoimento-card reveal">
          <div class="depoimento-card__stars">
            ${estrelas}
          </div>
          <p class="depoimento-card__text">
            "${depoimento.texto}"
          </p>
          <div class="depoimento-card__author">
            <img src="${depoimento.avatar}" alt="Foto de ${depoimento.nome}" class="depoimento-card__avatar" loading="lazy">
            <div class="depoimento-card__info">
              <span class="depoimento-card__name">${depoimento.nome}</span>
              <span class="depoimento-card__result">${depoimento.resultado}</span>
            </div>
          </div>
        </article>
      `;
    });
    
    depoimentosGrid.innerHTML = html;
    
    console.log('💬 Depoimentos: ' + CONFIG.depoimentos.length + ' carregados');
  }
  
  /**
   * Gera SVGs de estrelas para avaliação
   */
  function gerarEstrelas(quantidade) {
    const estrelaSVG = '<svg class="depoimento-card__star" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>';
    return estrelaSVG.repeat(quantidade);
  }
  
  // =====================================================
  // INSTAGRAM GRID (Embeds)
  // =====================================================
  
  function aplicarInstagramGrid() {
    const instagramGrid = document.querySelector('[data-config="instagram-grid"]');
    
    if (!instagramGrid) return;
    
    // Verifica se há posts configurados
    if (!CONFIG.urls.instagram.posts || CONFIG.urls.instagram.posts.length === 0) {
      console.warn('⚠️ Nenhum post do Instagram configurado');
      return;
    }
    
    // Filtra posts válidos (que não sejam placeholders)
    const postsValidos = CONFIG.urls.instagram.posts.filter(post => 
      post.url && !post.url.includes('[PREENCHER]')
    );
    
    if (postsValidos.length === 0) {
      // Se não há posts válidos, exibe placeholders visuais
      instagramGrid.innerHTML = gerarPlaceholdersInstagram(6);
      return;
    }
    
    // Gera os embeds do Instagram
    let html = '';
    postsValidos.forEach(post => {
      // Extrai o código do post da URL (ex: /p/ABC123xyz/)
      const postCode = extrairCodigoPost(post.url);
      
      if (postCode) {
        // Usa a URL normalizada para o embed
        const urlEmbed = normalizarUrlInstagram(post.url);
        
        html += `
          <div class="instagram__item">
            <blockquote 
              class="instagram-media" 
              data-instgrm-captioned 
              data-instgrm-permalink="${urlEmbed}"
              data-instgrm-version="14"
              style="
                background:#FFF; 
                border:0; 
                border-radius:3px; 
                box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); 
                margin: 0; 
                max-width:100%; 
                min-width:100%; 
                padding:0; 
                width:100%;
              ">
              <a href="${urlEmbed}" target="_blank" rel="noopener" style="
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                padding: 40px 20px;
                text-decoration: none;
                color: #262626;
                min-height: 200px;
              ">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="#E1306C">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span style="margin-top: 15px; font-size: 14px;">Ver post no Instagram</span>
              </a>
            </blockquote>
          </div>
        `;
      }
    });
    
    console.log('📸 Instagram Grid: ' + postsValidos.length + ' posts carregados');
    
    instagramGrid.innerHTML = html;
    
    // Carrega o script do Instagram para renderizar os embeds
    carregarScriptInstagram();
  }
  
  /**
   * Extrai o código do post a partir da URL do Instagram
   */
  function extrairCodigoPost(url) {
    // Suporta URLs como:
    // https://www.instagram.com/p/ABC123xyz/
    // https://instagram.com/p/ABC123xyz/
    // https://www.instagram.com/reel/ABC123xyz/
    // https://www.instagram.com/usuario/p/ABC123xyz/
    const match = url.match(/instagram\.com\/(?:[^\/]+\/)?(p|reel|tv)\/([A-Za-z0-9_-]+)/);
    return match ? match[2] : null;
  }
  
  /**
   * Normaliza a URL do Instagram para o formato padrão de embed
   */
  function normalizarUrlInstagram(url) {
    const codigo = extrairCodigoPost(url);
    if (!codigo) return url;
    
    // Detecta o tipo (p, reel, tv)
    const tipoMatch = url.match(/instagram\.com\/(?:[^\/]+\/)?(p|reel|tv)\//);
    const tipo = tipoMatch ? tipoMatch[1] : 'p';
    
    return `https://www.instagram.com/${tipo}/${codigo}/`;
  }
  
  /**
   * Carrega o script oficial do Instagram para renderizar embeds
   */
  function carregarScriptInstagram() {
    // Verifica se o script já foi carregado
    if (window.instgrm) {
      window.instgrm.Embeds.process();
      return;
    }
    
    // Verifica se o script já está sendo carregado
    if (document.querySelector('script[src*="instagram.com/embed.js"]')) {
      return;
    }
    
    // Cria e adiciona o script
    const script = document.createElement('script');
    script.async = true;
    script.defer = true;
    script.src = '//www.instagram.com/embed.js';
    script.onload = function() {
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    };
    document.body.appendChild(script);
  }
  
  /**
   * Gera placeholders visuais para o grid do Instagram
   * quando os posts ainda não foram configurados
   */
  function gerarPlaceholdersInstagram(quantidade) {
    let html = '';
    
    for (let i = 0; i < quantidade; i++) {
      html += `
        <div class="instagram__item instagram__item--placeholder">
          <div class="instagram__placeholder">
            <svg class="instagram__placeholder-icon" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
              <circle cx="12" cy="12" r="3.5"/>
            </svg>
            <span class="instagram__placeholder-text">Post ${i + 1}</span>
          </div>
        </div>
      `;
    }
    
    return html;
  }
  
  // =====================================================
  // UTILITÁRIOS
  // =====================================================
  
  /**
   * Substitui texto em todos os elementos que correspondem ao seletor
   */
  function substituirTexto(seletor, de, para) {
    const elementos = document.querySelectorAll(seletor);
    elementos.forEach(el => {
      if (el.textContent.includes(de)) {
        el.textContent = el.textContent.replace(new RegExp(de, 'g'), para);
      }
    });
  }
  
  /**
   * Substitui HTML em todos os elementos que correspondem ao seletor
   */
  function substituirHTML(seletor, de, para) {
    const elementos = document.querySelectorAll(seletor);
    elementos.forEach(el => {
      if (el.innerHTML.includes(de)) {
        el.innerHTML = el.innerHTML.replace(new RegExp(de, 'g'), para);
      }
    });
  }
  
})();
