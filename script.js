/* ==========================================================================
   1. DADOS DO CATÁLOGO E ESTADO DA LOJA
   ========================================================================== */

// Catálogo oficial: preços ficam aqui (e não no HTML) para evitar adulteração no cliente
const PRODUCTS = [
  {
    id: "wm-cam-01",
    category: "Vestuário",
    watermark: "CORE",
    name: "Camiseta WODMARK Core",
    description: "Malha leve com toque macio e caimento atlético para treinos intensos.",
    price: 119.9,
  },
  {
    id: "wm-acc-01",
    category: "Acessórios",
    watermark: "SPEED",
    name: "Corda de Velocidade Pro",
    description: "Rolamento fluido e cabo ajustável para séries duplas de alta cadência.",
    price: 89.9,
  },
  {
    id: "wm-grip-01",
    category: "Grip & Suporte",
    watermark: "WRIST",
    name: "Munhequeira Elástica Azul",
    description: "Firmeza e estabilidade no punho para movimentos de LPO e ginástica.",
    price: 54.9,
  },
  {
    id: "wm-cam-02",
    category: "Vestuário",
    watermark: "LEGACY",
    name: "Regata WODMARK Legacy",
    description: "Cavas amplas para mobilidade total em movimentos acima da cabeça.",
    price: 109.9,
  },
  {
    id: "wm-acc-02",
    category: "Acessórios",
    watermark: "HYDRA",
    name: "Garrafa Térmica Box 950ml",
    description: "Conserva água gelada durante todo o treino sem vazar na mochila.",
    price: 94.9,
  },
  {
    id: "wm-grip-02",
    category: "Grip & Suporte",
    watermark: "GRIP",
    name: "Hand Grip de Alta Aderência",
    description: "Proteção para as palmas em barras, argolas e pull-ups de alto volume.",
    price: 139.9,
  },
];

// Categoria ativa no filtro ("ALL" mostra todos os produtos)
let activeCategory = "ALL";

// Carrinho atual: cada item guarda apenas o ID do produto e a quantidade
let cart = [];

/* ==========================================================================
   2. REFERÊNCIAS DO DOM
   ========================================================================== */
const productsGridEl = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartCountEl = document.getElementById("cart-count");
const cartItemsEl = document.getElementById("cart-items");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartDrawerEl = document.getElementById("cart-drawer");
const cartBackdropEl = document.getElementById("cart-backdrop");
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutMsgEl = document.getElementById("checkout-msg");
const scrollProgressEl = document.getElementById("scroll-progress");

/* ==========================================================================
   3. FORMATAÇÃO E RENDERIZAÇÃO DOS PRODUTOS + FILTROS
   ========================================================================== */

/**
 * Converte um número (ex.: 119.9) para o padrão monetário brasileiro ("R$ 119,90").
 */
function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/**
 * Renderiza os cards de produtos de acordo com a categoria selecionada.
 */
function renderProducts() {
  // Limpa o grid antes de desenhar novamente para não duplicar cards
  productsGridEl.replaceChildren();

  const filteredProducts =
    activeCategory === "ALL"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    // Área visual superior do card com badge de categoria e marca d'água
    const visual = document.createElement("div");
    visual.className = "product-card__visual";

    const badge = document.createElement("span");
    badge.className = "product-card__badge";
    badge.textContent = product.category;

    const watermark = document.createElement("span");
    watermark.className = "product-card__watermark";
    watermark.textContent = product.watermark;

    visual.append(badge, watermark);

    // Corpo com nome e descrição do produto
    const body = document.createElement("div");
    body.className = "product-card__body";

    const title = document.createElement("h3");
    title.className = "product-card__title";
    title.textContent = product.name;

    const desc = document.createElement("p");
    desc.className = "product-card__desc";
    desc.textContent = product.description;

    body.append(title, desc);

    // Rodapé do card com preço, parcelamento e botão de adicionar ao carrinho
    const footer = document.createElement("div");
    footer.className = "product-card__footer";

    const priceBox = document.createElement("div");
    priceBox.className = "product-card__price-box";

    const priceEl = document.createElement("span");
    priceEl.className = "product-card__price";
    priceEl.textContent = formatBRL(product.price);

    const installmentEl = document.createElement("span");
    installmentEl.className = "product-card__installment";
    installmentEl.textContent = `ou 6x de ${formatBRL(product.price / 6)} sem juros`;

    priceBox.append(priceEl, installmentEl);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn--primary";
    addBtn.textContent = "Adicionar";
    addBtn.addEventListener("click", () => {
      addToCart(product.id);
      openCart();
    });

    footer.append(priceBox, addBtn);
    card.append(visual, body, footer);
    productsGridEl.appendChild(card);
  });
}

/* ==========================================================================
   4. LÓGICA DO CARRINHO (ADICIONAR, QUANTIDADE, REMOVER E SUBTOTAL)
   ========================================================================== */

/**
 * Adiciona um produto ao carrinho ou aumenta sua quantidade em 1.
 */
function addToCart(productId) {
  const existingItem = cart.find((item) => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }

  checkoutMsgEl.textContent = "";
  renderCart();
}

/**
 * Soma ou subtrai quantidade de um item; se chegar a 0, remove do carrinho.
 */
function changeQuantity(productId, delta) {
  const targetItem = cart.find((item) => item.productId === productId);
  if (!targetItem) return;

  targetItem.quantity += delta;

  if (targetItem.quantity <= 0) {
    cart = cart.filter((item) => item.productId !== productId);
  }

  renderCart();
}

/**
 * Remove totalmente um produto do carrinho.
 */
function removeFromCart(productId) {
  cart = cart.filter((item) => item.productId !== productId);
  renderCart();
}

/**
 * Atualiza o contador do topo, a lista de itens na gaveta e o subtotal.
 */
function renderCart() {
  // Soma todas as quantidades de itens no carrinho
  const totalUnits = cart.reduce((acc, item) => acc + item.quantity, 0);
  cartCountEl.textContent = String(totalUnits);

  cartItemsEl.replaceChildren();

  if (cart.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "product-card__desc";
    emptyMsg.textContent = "Seu carrinho está vazio no momento.";
    cartItemsEl.appendChild(emptyMsg);
    cartSubtotalEl.textContent = formatBRL(0);
    return;
  }

  let subtotal = 0;

  cart.forEach((item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) return;

    const lineTotal = product.price * item.quantity;
    subtotal += lineTotal;

    const row = document.createElement("div");
    row.className = "cart-item";

    const top = document.createElement("div");
    top.className = "cart-item__top";

    const nameSpan = document.createElement("span");
    nameSpan.textContent = product.name;

    const linePriceSpan = document.createElement("span");
    linePriceSpan.textContent = formatBRL(lineTotal);

    top.append(nameSpan, linePriceSpan);

    const controls = document.createElement("div");
    controls.className = "cart-item__controls";

    const qtyGroup = document.createElement("div");
    qtyGroup.className = "qty-group";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "qty-btn";
    minusBtn.textContent = "-";
    minusBtn.setAttribute("aria-label", `Diminuir quantidade de ${product.name}`);
    minusBtn.addEventListener("click", () => changeQuantity(product.id, -1));

    const qtySpan = document.createElement("span");
    qtySpan.textContent = String(item.quantity);

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "qty-btn";
    plusBtn.textContent = "+";
    plusBtn.setAttribute("aria-label", `Aumentar quantidade de ${product.name}`);
    plusBtn.addEventListener("click", () => changeQuantity(product.id, 1));

    qtyGroup.append(minusBtn, qtySpan, plusBtn);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "Remover";
    removeBtn.addEventListener("click", () => removeFromCart(product.id));

    controls.append(qtyGroup, removeBtn);
    row.append(top, controls);
    cartItemsEl.appendChild(row);
  });

  cartSubtotalEl.textContent = formatBRL(subtotal);
}

/* ==========================================================================
   5. GAVETA DO CARRINHO E EFEITOS DE ROLAGEM / REVELAÇÃO
   ========================================================================== */

function openCart() {
  cartDrawerEl.classList.add("is-open");
  cartDrawerEl.setAttribute("aria-hidden", "false");
  cartBackdropEl.hidden = false;
}

function closeCart() {
  cartDrawerEl.classList.remove("is-open");
  cartDrawerEl.setAttribute("aria-hidden", "true");
  cartBackdropEl.hidden = true;
}

/**
 * Calcula a porcentagem rolada da página e ajusta a largura da barra superior.
 */
function updateScrollProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  scrollProgressEl.style.width = `${Math.min(100, Math.max(0, percent))}%`;
}

/**
 * Observa seções com a classe ".reveal" e adiciona ".is-visible" ao entrarem na tela.
 */
function setupRevealObserver() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. EVENTOS E INICIALIZAÇÃO
   ========================================================================== */

// Troca a categoria ativa e atualiza o visual do botão clicado
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category || "ALL";

    filterButtons.forEach((otherBtn) => {
      otherBtn.classList.toggle("is-active", otherBtn === btn);
    });

    renderProducts();
  });
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartBackdropEl.addEventListener("click", closeCart);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutMsgEl.textContent = "Adicione pelo menos um produto antes de finalizar.";
    return;
  }

  const finalTotal = cartSubtotalEl.textContent;
  cart = [];
  renderCart();
  checkoutMsgEl.textContent = `Pedido simulado confirmado (${finalTotal}). Obrigado por treinar com a WODMARK!`;
});

window.addEventListener("scroll", updateScrollProgress, { passive: true });

// Executa ao carregar a página
renderProducts();
renderCart();
setupRevealObserver();
updateScrollProgress();