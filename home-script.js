const grid = document.getElementById("productGrid");
const filters = document.getElementById("filters");
const dialog = document.getElementById("productDialog");
const dialogContent = document.getElementById("dialogContent");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
let currentFilter = "All";

function getWhatsAppNumber() {
  const value = window.SAKHYIA_SETTINGS?.whatsappNumber || "";
  const digits = value.replace(/\D/g, "");
  return !/[xX]/.test(value) && digits.length >= 8 && digits.length <= 15 ? digits : "";
}

function safeText(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function renderProducts() {
  const list = (window.products || []).filter(product =>
    currentFilter === "All" || product.category === currentFilter
  );
  if (!list.length) {
    grid.innerHTML = '<div class="empty-note">Our collection is being thoughtfully curated.<br>New pieces will appear here soon.</div>';
    return;
  }

  grid.innerHTML = list.map(product => `
    <article class="product-card" tabindex="0" role="button" data-id="${safeText(product.id)}" aria-label="View ${safeText(product.name)}">
      <div class="product-photo">
        ${product.image ? `<img src="${safeText(product.image)}" alt="${safeText(product.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">` : ""}
        <div class="no-image" ${product.image ? 'style="display:none"' : ""}>Sakhyia</div>
      </div>
      <div class="product-info">
        <div class="product-category">${safeText(product.category)}</div>
        <div class="product-name">${safeText(product.name)}</div>
        <div class="product-price">${safeText(product.price || "Enquire for price")}</div>
      </div>
    </article>`).join("");

  grid.querySelectorAll(".product-card").forEach(card => {
    const open = () => showProduct(card.dataset.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    });
  });
}

function showProduct(id) {
  const product = (window.products || []).find(item => String(item.id) === String(id));
  if (!product) return;

  const message = `Hello Sakhyia, I'm interested in ${product.name} (${product.id}). Please share more details.`;
  const number = getWhatsAppNumber();
  const whatsappUrl = number
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : `mailto:${window.SAKHYIA_SETTINGS?.email || "info@sakhyia.com"}`;
  dialogContent.innerHTML = `<div class="dialog-layout">
    ${product.image
      ? `<img src="${safeText(product.image)}" alt="${safeText(product.name)}">`
      : '<div class="no-image">Sakhyia</div>'}
    <div class="dialog-copy"><div class="product-category">${safeText(product.category)}</div>
      <h3>${safeText(product.name)}</h3>
      <p>${safeText(product.description || "A thoughtfully selected piece from Sakhyia.")}</p>
      <p><strong>${safeText(product.price || "Enquire for price")}</strong></p>
      <a class="button" href="${safeText(whatsappUrl)}" ${whatsappUrl.startsWith("https:") ? 'target="_blank" rel="noopener"' : ""}>Enquire about this piece</a>
    </div></div>`;
  dialog.showModal();
}

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  currentFilter = button.dataset.filter;
  filters.querySelectorAll(".filter").forEach(filter => {
    const active = filter === button;
    filter.classList.toggle("active", active);
    filter.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
});

document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    currentFilter = link.dataset.categoryLink;
    filters.querySelectorAll(".filter").forEach(filter => {
      const active = filter.dataset.filter === currentFilter;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    renderProducts();
  });
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

const settings = window.SAKHYIA_SETTINGS || {};
const whatsappNumber = getWhatsAppNumber();
const whatsappLink = document.getElementById("whatsappLink");
if (whatsappNumber) {
  whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Sakhyia, I'd love to know more about your collection.")}`;
  whatsappLink.target = "_blank";
  whatsappLink.rel = "noopener";
} else {
  whatsappLink.href = `mailto:${settings.email || "info@sakhyia.com"}`;
  whatsappLink.textContent = "Contact Sakhyia";
}

const instagramLink = document.getElementById("instagramLink");
if (/^https:\/\/www\.instagram\.com\/[a-z0-9._]+\/?$/i.test(settings.instagramUrl || "")) {
  instagramLink.href = settings.instagramUrl;
} else {
  instagramLink.href = "#contact";
  instagramLink.textContent = "Instagram profile coming soon";
  instagramLink.setAttribute("aria-disabled", "true");
}
const emailLink = document.getElementById("emailLink");
emailLink.href = `mailto:${settings.email || "info@sakhyia.com"}`;
emailLink.textContent = settings.email || "info@sakhyia.com";
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
