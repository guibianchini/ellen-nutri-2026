/* =====================================================
   ELLEN PESSOA NUTRICIONISTA - JAVASCRIPT
   Arquivo: script.js
   Descrição: Funcionalidades interativas da landing page
   ===================================================== */

/**
 * =====================================================
 * ÍNDICE
 * =====================================================
 * 1. MENU MOBILE
 * 2. HEADER SCROLL (Sombra ao rolar)
 * 3. SMOOTH SCROLL (Navegação suave)
 * 4. SCROLL REVEAL (Animações ao scroll)
 * 5. ACTIVE LINK (Link ativo na navegação)
 * 6. INICIALIZAÇÃO
 * =====================================================
 */

// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {
  
  /* =====================================================
     1. MENU MOBILE
     ===================================================== */
  
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');
  const body = document.body;
  
  /**
   * Alterna o estado do menu mobile
   */
  function toggleMenu() {
    const isOpen = menuToggle.classList.toggle('menu-toggle--active');
    mobileMenu.classList.toggle('mobile-menu--open');
    
    // Atualiza atributos de acessibilidade
    menuToggle.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
    
    // Previne scroll do body quando menu está aberto
    body.style.overflow = isOpen ? 'hidden' : '';
  }
  
  /**
   * Fecha o menu mobile
   */
  function closeMenu() {
    menuToggle.classList.remove('menu-toggle--active');
    mobileMenu.classList.remove('mobile-menu--open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
  }
  
  // Event listeners do menu
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', toggleMenu);
    
    // Fecha menu ao clicar no botão X
    if (mobileMenuClose) {
      mobileMenuClose.addEventListener('click', closeMenu);
    }
    
    // Fecha menu ao clicar em um link
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });
    
    // Fecha menu ao pressionar ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('mobile-menu--open')) {
        closeMenu();
      }
    });
  }
  
  
  /* =====================================================
     2. HEADER SCROLL (Sombra ao rolar)
     ===================================================== */
  
  const header = document.getElementById('header');
  const scrollThreshold = 50; // Pixels para ativar a sombra
  
  /**
   * Adiciona/remove classe de scroll no header
   */
  function handleHeaderScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }
  
  // Executa no scroll com throttle para performance
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleHeaderScroll();
        ticking = false;
      });
      ticking = true;
    }
  });
  
  // Verifica estado inicial
  handleHeaderScroll();
  
  
  /* =====================================================
     3. SMOOTH SCROLL (Navegação suave)
     ===================================================== */
  
  /**
   * Implementa scroll suave para links âncora
   */
  const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
  
  smoothScrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Ignora links vazios ou apenas #
      if (href === '#' || href === '') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        // Calcula offset considerando o header fixo
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = targetPosition - headerHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  
  /* =====================================================
     4. SCROLL REVEAL (Animações ao scroll)
     ===================================================== */
  
  /**
   * Usa Intersection Observer para revelar elementos
   * quando entram na viewport
   */
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        // Opcional: para de observar após revelar (melhor performance)
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null, // Viewport
    rootMargin: '0px',
    threshold: 0.1 // 10% do elemento visível
  });
  
  // Observa todos os elementos com classe .reveal
  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
  
  
  /* =====================================================
     5. ACTIVE LINK (Link ativo na navegação)
     ===================================================== */
  
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  
  /**
   * Atualiza link ativo baseado na seção visível
   */
  function updateActiveLink() {
    const scrollPosition = window.scrollY + 100; // Offset para ativação
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('nav__link--active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('nav__link--active');
          }
        });
      }
    });
  }
  
  // Atualiza no scroll
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveLink();
      });
    }
  });
  
  
  /* =====================================================
     6. LAZY LOADING FALLBACK (Para navegadores antigos)
     ===================================================== */
  
  /**
   * Fallback para lazy loading em navegadores que não suportam nativamente
   */
  if ('loading' in HTMLImageElement.prototype) {
    // Browser suporta lazy loading nativo
    console.log('Lazy loading nativo suportado');
  } else {
    // Fallback com Intersection Observer
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    const lazyImageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          lazyImageObserver.unobserve(img);
        }
      });
    });
    
    lazyImages.forEach(img => {
      lazyImageObserver.observe(img);
    });
  }
  
  
  /* =====================================================
     7. UTILITÁRIOS
     ===================================================== */
  
  /**
   * Debounce - limita execução de funções
   * @param {Function} func - Função a ser executada
   * @param {number} wait - Tempo de espera em ms
   */
  function debounce(func, wait = 100) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
  
  /**
   * Throttle - limita frequência de execução
   * @param {Function} func - Função a ser executada
   * @param {number} limit - Intervalo mínimo em ms
   */
  function throttle(func, limit = 100) {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
  
  
  /* =====================================================
     CONSOLE LOG - Indicador de carregamento
     ===================================================== */
  
  console.log('🥗 Ellen Pessoa Nutricionista - Site carregado com sucesso!');
  
});
