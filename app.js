(function () {
  const data = window.BAKERY_CATALOG;
  if (!data) return;

  const { bakery, flavors, cakes } = data;
  let activeCategory = "All";
  let searchQuery = "";

  // Elements
  const sampleBanner = document.getElementById("sample-banner");
  const bakeryNameEl = document.getElementById("bakery-name");
  const bakeryTaglineEl = document.getElementById("bakery-tagline");
  const brandLogoEl = document.getElementById("brand-logo");
  const brandMonogramEl = document.getElementById("brand-monogram");
  const heroBadgeEl = document.getElementById("hero-badge");
  const advanceNoticeEl = document.getElementById("advance-notice");
  const pickupNoteEl = document.getElementById("pickup-note");
  const categoryPillsEl = document.getElementById("category-pills");
  const cakeGridEl = document.getElementById("cake-grid");
  const emptyStateEl = document.getElementById("empty-state");
  const searchInputEl = document.getElementById("search-input");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const flavorsGridEl = document.getElementById("flavors-grid");
  const contactChipsEl = document.getElementById("contact-chips");
  const footerCopyEl = document.getElementById("footer-copy");
  const footerCityEl = document.getElementById("footer-city");

  // Lightbox elements
  const lightboxEl = document.getElementById("lightbox");
  const lightboxBackdropEl = document.getElementById("lightbox-backdrop");
  const lightboxCloseEl = document.getElementById("lightbox-close");
  const lightboxMediaEl = document.getElementById("lightbox-media");
  const lightboxCodeEl = document.getElementById("lightbox-code");
  const lightboxTitleEl = document.getElementById("lightbox-title");
  const lightboxDescEl = document.getElementById("lightbox-desc");
  const lightboxPricesEl = document.getElementById("lightbox-prices");
  const lightboxActionEl = document.getElementById("lightbox-action");

  function buildWhatsAppUrl(cake) {
    const cleanNumber = (bakery.whatsappNumber || "").replace(/\D/g, "");
    if (!cleanNumber) return null;
    const text = cake
      ? `Hi ${bakery.name}! I'd like to inquire about "${cake.name}" (Code: ${cake.id}).`
      : `Hi ${bakery.name}! I'd like to order a custom cake from your catalog.`;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
  }

  function formatPrice(amount) {
    return `${bakery.currency || "₹"}${Number(amount).toLocaleString("en-IN")}`;
  }

  function createPlaceholderSvg(label) {
    return `
      <div class="cake-placeholder">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"></path>
          <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"></path>
          <path d="M2 21h20"></path>
          <path d="M7 8v3"></path>
          <path d="M12 8v3"></path>
          <path d="M17 8v3"></path>
          <path d="M7 4h.01"></path>
          <path d="M12 4h.01"></path>
          <path d="M17 4h.01"></path>
        </svg>
        <span>${label}</span>
      </div>
    `;
  }

  function initBakeryDetails() {
    document.title = `${bakery.name} — Custom Cake Catalog`;
    bakeryNameEl.textContent = bakery.name;
    bakeryTaglineEl.textContent = bakery.tagline;
    brandMonogramEl.textContent = (bakery.name || "A").trim().charAt(0).toUpperCase();

    if (bakery.logo) {
      brandLogoEl.src = bakery.logo;
      brandLogoEl.alt = `${bakery.name} logo`;
      brandLogoEl.hidden = false;
      brandMonogramEl.hidden = true;
    }

    if (bakery.egglessBadge) heroBadgeEl.textContent = bakery.egglessBadge;
    if (bakery.advanceOrderNotice) advanceNoticeEl.textContent = bakery.advanceOrderNotice;
    if (bakery.pickupDeliveryNote) pickupNoteEl.textContent = bakery.pickupDeliveryNote;

    const hasOnlySamples = cakes.length > 0 && cakes.every((c) => c.isSample);
    sampleBanner.hidden = !hasOnlySamples;

    const pdfTarget = bakery.pdfFile || "catalog-pdf.html";
    ["nav-pdf-btn", "hero-pdf-btn", "footer-pdf-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = pdfTarget;
    });

    const generalWa = buildWhatsAppUrl(null);
    ["hero-wa-btn", "footer-wa-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (generalWa) {
        el.href = generalWa;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
    });

    const chips = [];
    if (bakery.phoneDisplay) chips.push(`Phone / WhatsApp: ${bakery.phoneDisplay}`);
    if (bakery.instagramHandle) chips.push(`Instagram: ${bakery.instagramHandle}`);
    if (bakery.city) chips.push(`Location: ${bakery.city}`);

    contactChipsEl.innerHTML = chips
      .map((text) => `<span class="contact-chip">${text}</span>`)
      .join("");

    footerCopyEl.textContent = `© ${new Date().getFullYear()} ${bakery.name}`;
    footerCityEl.textContent = bakery.city || "";
  }

  function renderCategories() {
    const categories = ["All", ...new Set(cakes.map((c) => c.category).filter(Boolean))];
    categoryPillsEl.innerHTML = "";
    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pill${category === activeCategory ? " active" : ""}`;
      btn.textContent = category;
      btn.addEventListener("click", () => {
        activeCategory = category;
        renderCategories();
        renderCakes();
      });
      categoryPillsEl.appendChild(btn);
    });
  }

  function renderCakes() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = cakes.filter((cake) => {
      const matchesCategory = activeCategory === "All" || cake.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = [
        cake.id,
        cake.name,
        cake.category,
        cake.description,
        ...(cake.flavors || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    cakeGridEl.innerHTML = "";
    emptyStateEl.hidden = filtered.length > 0;

    filtered.forEach((cake) => {
      const card = document.createElement("article");
      card.className = "cake-card";

      const media = document.createElement("div");
      media.className = "cake-media";
      media.setAttribute("role", "button");
      media.setAttribute("tabindex", "0");
      media.setAttribute("aria-label", `Preview ${cake.name}`);

      if (cake.image) {
        const img = document.createElement("img");
        img.src = cake.image;
        img.alt = cake.name;
        img.loading = "lazy";
        img.onerror = () => {
          media.innerHTML = createPlaceholderSvg("Photo not found: " + cake.image);
          appendBadges(media, cake);
        };
        media.appendChild(img);
      } else {
        media.innerHTML = createPlaceholderSvg("Your Cake Photo Here");
      }
      appendBadges(media, cake);

      media.addEventListener("click", () => openLightbox(cake));
      media.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(cake);
        }
      });

      const body = document.createElement("div");
      body.className = "cake-body";

      const pricesHtml = (cake.prices || [])
        .map(
          (p) =>
            `<span class="price-chip">${p.weight}: <strong>${formatPrice(p.price)}</strong></span>`
        )
        .join("");

      const flavorsHtml = (cake.flavors || [])
        .map((f) => `<span class="flavor-tag">${f}</span>`)
        .join("");

      const waUrl = buildWhatsAppUrl(cake);
      const orderBtnHtml = waUrl
        ? `<a class="btn btn-primary btn-sm" href="${waUrl}" target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>`
        : `<a class="btn btn-primary btn-sm" href="#order-info">Order Inquiry</a>`;

      body.innerHTML = `
        <span class="cake-code">${cake.id}</span>
        <h3 class="cake-title">${cake.name}</h3>
        ${cake.description ? `<p class="cake-desc">${cake.description}</p>` : ""}
        <div class="price-list">${pricesHtml}</div>
        ${flavorsHtml ? `<div class="flavor-tags">${flavorsHtml}</div>` : ""}
        <div class="cake-actions">
          ${orderBtnHtml}
          <button type="button" class="btn btn-secondary btn-sm view-btn">Details</button>
        </div>
      `;

      body.querySelector(".view-btn").addEventListener("click", () => openLightbox(cake));

      card.appendChild(media);
      card.appendChild(body);
      cakeGridEl.appendChild(card);
    });
  }

  function appendBadges(container, cake) {
    const badges = document.createElement("div");
    badges.className = "cake-badges";
    badges.innerHTML = `
      <span class="badge">${cake.category || "Custom"}</span>
      ${cake.eggless ? '<span class="badge badge-eggless">Eggless</span>' : ""}
    `;
    container.appendChild(badges);
  }

  function renderFlavors() {
    flavorsGridEl.innerHTML = (flavors || [])
      .map(
        (fl) => `
        <div class="flavor-card">
          <h3>${fl.name}</h3>
          <p>${fl.note || ""}</p>
        </div>
      `
      )
      .join("");
  }

  function openLightbox(cake) {
    lightboxMediaEl.innerHTML = cake.image
      ? `<img src="${cake.image}" alt="${cake.name}" />`
      : createPlaceholderSvg("Your Cake Photo Here");
    lightboxCodeEl.textContent = `${cake.id} • ${cake.category || "Custom"}`;
    lightboxTitleEl.textContent = cake.name;
    lightboxDescEl.textContent = cake.description || "";
    lightboxPricesEl.innerHTML = (cake.prices || [])
      .map(
        (p) =>
          `<span class="price-chip">${p.weight}: <strong>${formatPrice(p.price)}</strong></span>`
      )
      .join("");

    const waUrl = buildWhatsAppUrl(cake);
    lightboxActionEl.innerHTML = waUrl
      ? `<a class="btn btn-primary btn-block" href="${waUrl}" target="_blank" rel="noopener noreferrer">Order "${cake.name}" on WhatsApp</a>`
      : `<a class="btn btn-primary btn-block" href="#order-info" id="lightbox-contact-link">Contact to Order</a>`;

    const contactLink = document.getElementById("lightbox-contact-link");
    if (contactLink) {
      contactLink.addEventListener("click", closeLightbox);
    }

    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightboxEl.hidden = true;
    document.body.style.overflow = "";
  }

  searchInputEl.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCakes();
  });

  resetFiltersBtn.addEventListener("click", () => {
    activeCategory = "All";
    searchQuery = "";
    searchInputEl.value = "";
    renderCategories();
    renderCakes();
  });

  lightboxBackdropEl.addEventListener("click", closeLightbox);
  lightboxCloseEl.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightboxEl.hidden) closeLightbox();
  });

  initBakeryDetails();
  renderCategories();
  renderCakes();
  renderFlavors();
})();
