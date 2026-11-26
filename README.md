# 🏋️ WODMARK Store — Vitrine & Carrinho Interativo

Mini e-commerce responsivo construído do zero em **HTML5, CSS3 e JavaScript (Vanilla JS)** como projeto prático de evolução em desenvolvimento front-end, efeitos visuais, experiência do usuário e segurança no navegador.

> *"WOD por WOD, construímos o nosso legado."*

---

## 🎯 Objetivo do Projeto
Registrar na prática o meu avanço como desenvolvedor:
- Estruturar páginas HTML semânticas e acessíveis.
- Criar interfaces responsivas (*Mobile-First*) com identidade visual própria (**Preto Profundo**, **Azul Elétrico** e **Branco Nítido**).
- Desenvolver efeitos suaves de navegação, barra de progresso de rolagem, animações nos cards de produtos e gaveta lateral (*drawer*) para o carrinho.
- Implementar lógica de carrinho com cálculo automático de quantidades e subtotal, aplicando boas práticas de segurança no front-end.

---

## ✨ Funcionalidades
- **Catálogo Dinâmico:** cards de produtos gerados via JavaScript com efeito de elevação (`translateY`), destaque de borda e sombra no `:hover` e `:focus-within`.
- **Carrinho Funcional:**
  - Adicionar produtos ao carrinho.
  - Aumentar (`+`) e diminuir (`-`) quantidades (removendo automaticamente se chegar a `0`).
  - Remover itens individualmente.
  - Cálculo automático do contador de itens e do subtotal em `R$`.
  - Simulação de finalização de pedido com feedback visual.
- **Efeitos de Página:**
  - Rolagem suave (`scroll-behavior: smooth`).
  - Barra de progresso no topo conforme a rolagem da página.
  - Revelação gradual das seções ao entrar na tela (`IntersectionObserver`).
- **Seção "Acompanhe Meu Avanço":** registro visual do que já foi concluído e do que vem a seguir.

---

## 🛡️ Segurança no Front-end (*Security by Design*)
- **Preços centralizados no JavaScript:** os valores dos produtos ficam no array `PRODUCTS` no `script.js`, evitando confiar em preços alterados diretamente no HTML via *DevTools*.
- **Renderização segura no DOM:** criação de elementos e atualização de textos com `textContent` (em vez de `innerHTML` com dados dinâmicos), reduzindo riscos de **XSS**.

---

## 🗺️ Diário de Evolução (Roadmap)
- [x] Criação do repositório no GitHub e `README.md`
- [x] Estrutura base (`index.html`), estilos/efeitos (`style.css`) e carrinho (`script.js`)
- [ ] Salvar o carrinho no `localStorage` para não perder ao recarregar a página
- [ ] Adicionar filtro por categoria e busca de produtos
- [ ] Evoluir para integração com back-end / API / automação nas próximas etapas

---

## 📁 Estrutura de Arquivos
```text
wodmark-store/
├── README.md
├── index.html
├── style.css
└── script.js
