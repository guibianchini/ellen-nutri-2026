# 🥗 Ellen Pessoa - Nutricionista | Landing Page

Landing page profissional para a nutricionista Ellen Pessoa, focada em conversão e agendamento de consultas.

![Status](https://img.shields.io/badge/status-pronto-green)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 🚀 Início Rápido

### 1️⃣ Configurar Dados

Edite o arquivo **`config.js`** com os dados da profissional:

```javascript
// config.js - Exemplo de configuração
const CONFIG = {
  personal: {
    nome: 'Ellen Pessoa',
    crn: { numero: '23095', regiao: 'P' }
  },
  contato: {
    telefone: { numero: '63999437922' },
    email: 'ellenp.nutri@gmail.com'
  }
  // ... demais configurações
}
```

✅ **Checklist de configuração:**
- [x] Nome e CRN
- [x] Telefone/WhatsApp  
- [x] Email e localização (Palmas/TO)
- [x] Instagram (@ellenpessoa.nutri)
- [x] Depoimentos
- [x] Serviços oferecidos

### 2️⃣ Adicionar Imagens

```
images/
├── logo/
│   └── ellenpessoa-nutri.svg
├── hero/
│   ├── ellen-pessoa-hero.jpg
│   └── ellen-pessoa-sobre.jpg
├── cta/
│   └── ellen-pessoa-cta.jpg
├── depoimentos/
│   ├── avatar-1.png, avatar-2.png, avatar-3.png
│   └── depoimento-1.jpg, depoimento-2.jpg, depoimento-3.jpg
└── instagram/
    └── (posts do feed)
```

### 3️⃣ Executar

```bash
# Opção 1: Abrir diretamente no navegador
open index.html

# Opção 2: Servidor local (recomendado)
npx serve
# ou
python -m http.server 8000
```

---

## 📋 Sobre o Projeto

Landing page moderna e responsiva desenvolvida com foco em:

- ✅ **Configuração Centralizada** - Todos os dados em `config.js`
- ✅ **Conversão** - CTAs estratégicos para WhatsApp
- ✅ **Performance** - CSS modular, zero dependências JS externas
- ✅ **SEO** - Meta tags otimizadas (Open Graph, Twitter Cards)
- ✅ **Acessibilidade** - HTML semântico e ARIA labels
- ✅ **Mobile-first** - Design responsivo

---

## 🛠️ Stack Técnica

| Tecnologia      | Uso                               |
| --------------- | --------------------------------- |
| HTML5           | Estrutura semântica               |
| CSS3            | Arquitetura modular (18 arquivos) |
| JavaScript ES6+ | Config dinâmica + interações      |
| Google Fonts    | Inter + Playfair Display          |

### ✅ Zero Dependências Externas
- Sem frameworks (React, Vue)
- Sem bibliotecas CSS (Bootstrap, Tailwind)
- Sem jQuery
- Sem build tools obrigatórios

---

## 📁 Estrutura do Projeto

```
ellen-nutri-2026/
├── index.html              # Landing page principal
├── links.html              # Página estilo Linktree
├── config.js               # ⚙️ Configurações centralizadas
├── config-loader.js        # 🔧 Aplica configs no HTML
├── script.js               # Interatividade (scroll, menu)
├── README.md
│
├── styles/                 # 🎨 CSS Modular
│   ├── main.css            # Importa todos os módulos
│   ├── _responsive.css     # Media queries
│   ├── base/
│   │   ├── _variables.css  # Cores, fontes, espaçamentos
│   │   ├── _reset.css      # Reset CSS
│   │   └── _typography.css # Tipografia
│   ├── layout/
│   │   ├── _grid.css       # Sistema de grid
│   │   ├── _header.css     # Header/navegação
│   │   └── _footer.css     # Footer
│   ├── components/
│   │   ├── _buttons.css    # Botões
│   │   ├── _cards.css      # Cards
│   │   └── _glass.css      # Efeito glassmorphism
│   ├── sections/
│   │   ├── _hero.css
│   │   ├── _sobre.css
│   │   ├── _servicos.css
│   │   ├── _depoimentos.css
│   │   ├── _instagram.css
│   │   └── _cta-final.css
│   └── utilities/
│       ├── _utilities.css  # Classes utilitárias
│       └── _animations.css # Animações
│
└── images/
    ├── logo/
    ├── hero/
    ├── cta/
    ├── depoimentos/
    └── instagram/
```

---

## ⚙️ Sistema de Configuração

### Como Funciona

1. **`config.js`** - Armazena todos os dados:
   - Dados pessoais (nome, CRN, especialização)
   - Contato (telefone, email, localização)
   - Redes sociais (Instagram, posts)
   - Textos do site (hero, sobre, CTA)
   - Depoimentos e serviços
   - SEO (meta tags)

2. **`config-loader.js`** - Aplica automaticamente no HTML:
   - Usa atributos `data-config` nos elementos
   - Gera dinamicamente cards de serviços
   - Gera dinamicamente cards de depoimentos
   - Embeds do Instagram
   - Links do WhatsApp com mensagem

### Exemplo de Uso no HTML

```html
<!-- O texto é preenchido automaticamente -->
<h1 data-config="hero-titulo"></h1>
<span data-config="crn"></span>
<a href="#" data-config="whatsapp-link">Agendar</a>

<!-- Grids são gerados dinamicamente -->
<div data-config="servicos-grid"></div>
<div data-config="depoimentos-grid"></div>
```

### Validação

```javascript
// No console do navegador
CONFIG.validar(); 
// ✅ Todas as configurações foram preenchidas!
// ou
// ⚠️ Campos pendentes: materiais.ebookOuGuia.titulo
```

---

## 🎨 Design System

### Paleta de Cores - Terrosa e Sofisticada

```css
:root {
  /* Cores Principais */
  --color-bege-claro: #f5f1e3;       /* Background geral */
  --color-bege-medio: #e8dcc8;       /* Sections alternadas, cards */
  --color-marrom-chocolate: #5d4037; /* CTAs principais */
  --color-marrom-medio: #8d6e63;     /* Hover states */
  --color-marrom-rosado: #a1726a;    /* Detalhes, ícones */
  --color-rosa-terroso: #d4b5a8;     /* Detalhes sutis */
  --color-preto-suave: #2c2420;      /* Texto principal */
}
```

**Aplicação:**
- **Header/Navigation:** Background bege claro, texto marrom escuro
- **Hero CTA "Agendar consulta":** Marrom-chocolate (igual ao terno)
- **Botão WhatsApp:** Marrom-chocolate preenchido
- **Botão "Conhecer serviços":** Outline marrom-rosado
- **Destaque no título** ("cabe na sua vida"): Marrom-rosado
- **Social proof:** Ícones marrom-medio

### Tipografia

| Fonte                | Uso                |
| -------------------- | ------------------ |
| **Inter**            | Corpo do texto, UI |
| **Playfair Display** | Títulos, destaques |

### Breakpoints

```css
/* Mobile First */
/* Base: < 768px */
@media (min-width: 768px)  { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1280px) { /* Desktop Large */ }
```

---

## 📄 Páginas

| Página       | Descrição                      |
| ------------ | ------------------------------ |
| `index.html` | Landing page completa          |
| `links.html` | Linktree para bio do Instagram |

### Seções da Landing Page

1. **Header** - Logo + navegação + CTA
2. **Hero** - Headline + foto + social proof
3. **Sobre** - Apresentação + credenciais
4. **Serviços** - 4 cards (gerados via config)
5. **Depoimentos** - 3 cards com estrelas
6. **Instagram** - Grid com embeds
7. **CTA Final** - Chamada + imagem
8. **Footer** - Links + contato + copyright

---

## 🚀 Deploy

### Netlify (Recomendado)
```bash
# Build command: (vazio)
# Publish directory: /
```

### Vercel
- Importar como projeto estático

### GitHub Pages
- Settings > Pages > Branch: master > Folder: / (root)

---

## 🔧 Customização

### Alterar Cores
Edite `styles/base/_variables.css`

### Alterar Textos
Edite `config.js` na seção `textos`

### Adicionar Serviço
```javascript
// config.js
servicos: [
  // ... serviços existentes
  {
    id: 5,
    titulo: 'Novo Serviço',
    descricao: 'Descrição do serviço',
    icone: '<svg>...</svg>'
  }
]
```

### Adicionar Depoimento
```javascript
// config.js
depoimentos: [
  // ... depoimentos existentes
  {
    id: 4,
    nome: 'Nova Cliente',
    resultado: 'Resultado alcançado',
    texto: 'Depoimento completo...',
    avatar: 'images/depoimentos/depoimento-4.jpg',
    estrelas: 5
  }
]
```

---

## ✅ Checklist de Deploy

- [x] Dados configurados em `config.js`
- [ ] Imagens otimizadas (WebP)
- [ ] Favicon adicionado
- [ ] Testado em mobile
- [ ] Testado em diferentes navegadores
- [ ] Google Analytics (opcional)

---

## 📞 Contato

**Ellen Pessoa - Nutricionista**
- 📧 ellenp.nutri@gmail.com
- 📱 (63) 99943-7922
- 📷 [@ellenpessoa.nutri](https://instagram.com/ellenpessoa.nutri)
- 🏥 CRN1 23095/P
- 📍 Palmas/TO

---

## 📝 Licença

Projeto de uso exclusivo de Ellen Pessoa. Todos os direitos reservados.

---

*Desenvolvido com ❤️ por [Gui Bianchini](https://github.com/guibianchini)*
