# 🥗 Ellen Pessoa - Nutricionista | Landing Page

Landing page profissional para a nutricionista Ellen Pessoa, focada em conversão e agendamento de consultas.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 🚀 Início Rápido

### 1️⃣ Configurar Dados Pessoais

**IMPORTANTE:** Antes de publicar o site, configure todos os dados no arquivo **`config.js`**:

```bash
# Abra o arquivo config.js e preencha todos os campos marcados com [PREENCHER]
```

📖 **Leia o guia completo:** [`CONFIG-INSTRUCOES.md`](CONFIG-INSTRUCOES.md)

✅ **Checklist rápido:**
- [ ] CRN (número e região)
- [ ] Telefone/WhatsApp
- [ ] Email e localização
- [ ] URLs e Instagram
- [ ] Nomes dos depoimentos

### 2️⃣ Adicionar Imagens

Crie a estrutura de pastas e adicione as imagens:

```
images/
├── logo/
│   └── ellenpessoa-nutri.svg
├── icons/
│   ├── favicon-32x32.png
│   ├── favicon-16x16.png
│   ├── apple-touch-icon.png
│   └── instagram-placeholder.jpg
├── hero/
│   ├── ellen-pessoa-hero.jpg
│   └── ellen-pessoa-sobre.jpg
└── depoimentos/
    ├── avatar-1.jpg
    ├── avatar-2.jpg
    ├── avatar-3.jpg
    ├── depoimento-1.jpg
    ├── depoimento-2.jpg
    └── depoimento-3.jpg
```

### 3️⃣ Abrir no Navegador

```bash
# Basta abrir o index.html em qualquer navegador
# Não precisa de servidor local!
```

---

## 📋 Sobre o Projeto

Landing page moderna e responsiva para a nutricionista Ellen Pessoa, desenvolvida com foco em:

- **Configuração Centralizada:** Sistema inteligente que centraliza TODOS os dados em um único arquivo
- **Conversão:** CTAs estratégicos para agendamento via WhatsApp
- **Performance:** Código otimizado, sem dependências externas
- **SEO:** Meta tags otimizadas para buscadores
- **Acessibilidade:** Estrutura semântica e ARIA labels
- **Mobile-first:** Design responsivo priorizando dispositivos móveis

---

## 🛠️ Stack Técnica

| Tecnologia | Versão | Uso                 |
| ---------- | ------ | ------------------- |
| HTML5      | -      | Estrutura semântica |
| CSS3       | -      | Estilos e animações |
| JavaScript | ES6+   | Interatividade      |

### ✅ Zero Dependências
- Sem frameworks (React, Vue, etc.)
- Sem bibliotecas CSS (Bootstrap, Tailwind)
- Sem jQuery
- Sem build tools

---

## ⚙️ Sistema de Configuração Centralizada

### 🎯 O Problema Resolvido

Ao invés de buscar e editar dados espalhados por múltiplos arquivos HTML, **TUDO está centralizado em um único arquivo JavaScript**.

### 📦 Arquivos do Sistema

```
config.js              → Todas as configurações (dados pessoais, contatos, URLs, etc)
config-loader.js       → Aplica automaticamente as configs no HTML
CONFIG-INSTRUCOES.md   → Guia completo de uso
```

### ✨ O Que É Gerenciado

- ✅ **Dados Pessoais:** Nome, CRN, especialização, anos de experiência
- ✅ **Contato:** Telefone, WhatsApp, email, localização
- ✅ **URLs:** Site, Instagram, imagens de compartilhamento
- ✅ **Depoimentos:** Nomes, resultados, textos, avatares (3 depoimentos)
- ✅ **Estatísticas:** Total de pacientes, social proof
- ✅ **Materiais:** E-book ou guia gratuito
- ✅ **Meta Tags:** Open Graph, Twitter Cards, Canonical
- ✅ **Links:** WhatsApp com mensagem personalizada, Instagram

### 🚀 Como Funciona

1. **Edite apenas o `config.js`:**
```javascript
const CONFIG = {
  personal: {
    crn: { numero: '123456', regiao: 'SP' },
    anosExperiencia: 10
  },
  contato: {
    telefone: { numero: '11987654321' },
    email: 'contato@ellenpessoa.com.br'
  }
  // ... todos os outros dados
}
```

2. **O sistema aplica automaticamente** em todo o HTML!

3. **Validação integrada:**
```javascript
CONFIG.validar(); // Verifica campos pendentes
```

### 💡 Vantagens

| Antes                         | Depois               |
| ----------------------------- | -------------------- |
| Editar 15+ lugares no HTML    | Editar 1 arquivo     |
| Risco de esquecer algum lugar | Aplicação automática |
| Duplicação de código          | Código reutilizável  |
| Difícil manutenção            | Fácil atualização    |

📖 **Documentação completa:** [`CONFIG-INSTRUCOES.md`](CONFIG-INSTRUCOES.md)

---

## 🎨 Paleta de Cores (Brand Book)

```css
:root {
  /* Cores Principais */
  --color-primary: #a05359;      /* Vermelho - CTAs, destaques */
  --color-secondary: #fdddce;    /* Rosa - Backgrounds suaves */
  --color-background: #f5f1e3;   /* Peach Cream - Background principal */
  --color-accent: #e8c453;       /* Amarelo - Ícones, destaques */
  --color-text: #211f1e;         /* Preto - Texto principal */
  
  /* Variações */
  --color-primary-dark: #8a464b;
  --color-primary-light: #b86b71;
  --color-text-light: #4a4745;
}
```

### Elemento Distintivo
- **Símbolo Solar (raios):** Usado de forma sutil em watermarks, divisores e elementos decorativos

---

## 📁 Estrutura de Pastas

```
ellen-nutri-2026/
│
├── index.html              # Landing page principal
├── links.html              # Página estilo Linktree
├── style.css               # Estilos globais
├── script.js               # Funcionalidades JavaScript
├── .gitignore              # Arquivos ignorados pelo Git
├── README.md               # Este arquivo
│
├── images/
│   ├── logo/               # Logos da marca
│   │   ├── ellenpessoa.svg
│   │   ├── ellenpessoa-nutri.svg
│   │   └── ellenpessoa-nutricionista.svg
│   │
│   ├── hero/               # Imagens da seção hero
│   ├── depoimentos/        # Fotos de clientes/depoimentos
│   └── icons/              # Ícones diversos
│
└── assets/
    └── svg/                # SVGs decorativos e ícones
        ├── solar-symbol.svg
        └── decorative/
```

---

## 🚀 Desenvolvimento Local

### Pré-requisitos
- Navegador web moderno
- Editor de código (VS Code recomendado)
- Servidor local (opcional)

### Opção 1: Abrir diretamente
```bash
# Simplesmente abra o arquivo no navegador
open index.html
```

### Opção 2: Servidor local (recomendado)

**Com Python:**
```bash
# Python 3
python -m http.server 8000

# Acesse: http://localhost:8000
```

**Com VS Code:**
1. Instale a extensão "Live Server"
2. Clique com botão direito em `index.html`
3. Selecione "Open with Live Server"

**Com Node.js (npx):**
```bash
npx serve
```

---

## 📦 Deploy

### Netlify (Recomendado)
1. Faça push do código para o GitHub
2. Conecte o repositório no [Netlify](https://netlify.com)
3. Configure:
   - Build command: (deixe vazio)
   - Publish directory: `/`
4. Deploy automático a cada push

### Vercel
1. Importe o projeto do GitHub no [Vercel](https://vercel.com)
2. Configure como projeto estático
3. Deploy automático

### GitHub Pages
1. Vá em Settings > Pages
2. Selecione a branch `main`
3. Selecione a pasta `/` (root)
4. Acesse em `username.github.io/ellen-nutri-2026`

---

## 📄 Páginas

| Página       | Descrição                                    |
| ------------ | -------------------------------------------- |
| `index.html` | Landing page principal com todas as seções   |
| `links.html` | Página estilo Linktree para bio do Instagram |

### Seções da Landing Page
1. **Header** - Logo, navegação e CTA
2. **Hero** - Chamada principal + foto + social proof
3. **Sobre** - Apresentação da Ellen + credenciais
4. **Serviços** - Cards com serviços oferecidos
5. **Depoimentos** - Provas sociais de clientes
6. **Instagram** - Feed integrado
7. **CTA Final** - Chamada para ação
8. **Footer** - Links, contato e informações legais

---

## 🔧 Customização

### Alterar Cores
Edite as CSS Variables no início do arquivo `style.css`:
```css
:root {
  --color-primary: #sua-cor;
  /* ... */
}
```

### Alterar Conteúdo
Procure por `[INSERIR CONTEÚDO]` nos arquivos HTML para encontrar placeholders.

### Adicionar Imagens
1. Adicione as imagens nas pastas correspondentes em `/images`
2. Use formatos otimizados (WebP quando possível)
3. Inclua sempre o atributo `alt` para acessibilidade

---

## 📱 Breakpoints

```css
/* Mobile First */
/* Base: 0 - 767px (mobile) */

/* Tablet */
@media (min-width: 768px) { }

/* Desktop */
@media (min-width: 1024px) { }

/* Desktop Large */
@media (min-width: 1280px) { }
```

---

## ✅ Checklist de Deploy

- [ ] Todas as imagens otimizadas (WebP)
- [ ] Meta tags preenchidas
- [ ] Links do WhatsApp configurados
- [ ] Links das redes sociais atualizados
- [ ] Favicon adicionado
- [ ] Google Analytics configurado (opcional)
- [ ] Testado em mobile
- [ ] Testado em diferentes navegadores

---

## 📞 Contato

**Ellen Pessoa - Nutricionista**
- 📧 Email: [INSERIR EMAIL]
- 📱 WhatsApp: [INSERIR NÚMERO]
- 📷 Instagram: [@ellenpessoa](https://instagram.com/ellenpessoa)
- 🏥 CRN: [INSERIR CRN]

---

## 📝 Licença

Este projeto é de uso exclusivo de Ellen Pessoa. Todos os direitos reservados.

---

*Desenvolvido com ❤️ para Ellen Pessoa Nutricionista*
