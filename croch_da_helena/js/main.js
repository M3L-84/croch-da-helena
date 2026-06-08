// ================================================
//  RENDERIZAÇÃO DOS PRODUTOS
// ================================================

function wppLink(productName) {
  const msg = encodeURIComponent(
    `Olá Helena! Tenho interesse no *${productName}* 🧶 Pode me passar mais detalhes?`
  );
  return `https://wa.me/${WHATSAPP}?text=${msg}`;
}

function createCard(product) {
  const badge = product.badge
    ? `<div class="card__badge">${product.badge}</div>`
    : "";

  return `
    <div class="card">
      <div class="card__img-wrap">
        <img class="card__img" src="${product.image}" alt="${product.name}" loading="lazy" />
        ${badge}
      </div>
      <div class="card__body">
        <div class="card__category">${product.category}</div>
        <div class="card__name">${product.name}</div>
        <div class="card__price">${product.price} <span>artesanal</span></div>
        <a class="card__btn" href="${wppLink(product.name)}" target="_blank">
          Quero este ✦
        </a>
      </div>
    </div>
  `;
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;
  grid.innerHTML = products.map(createCard).join("");
}

document.addEventListener("DOMContentLoaded", renderProducts);
