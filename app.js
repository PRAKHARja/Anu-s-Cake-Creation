(function () {
  const data = window.BAKERY_CATALOG;
  if (!data) return;

  const { bakery, ratings, highlights, menuRates, flavors, cakes } = data;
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
  const ratingsStripEl = document.getElementById("ratings-strip");
  const highlightsGridEl = document.getElementById("highlights-grid");
  const rateCardGridEl = document.getElementById("rate-card-grid");
  const categoryPillsEl = document.getElementById("category-pills");
  const cakeGridEl = document.getElementById("cake-grid");
  const emptyStateEl = document.getElementById("empty-state");
  const searchInputEl = document.getElementById("search-input");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const flavorsGridEl = document.getElementById("flavors-grid");
  const contactChipsEl = document.getElementById("contact-chips");
  const addressListEl = document.getElementById("address-list");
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
      ? `Hi ${bakery.name}! I'd like to order "${cake.name}" (Code: ${cake.id}).`
      : `Hi ${bakery.name}! I'd like to inquire about ordering a fresh eggless cake.`;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
  }

  function formatPrice(amount) {
    return `${bakery.currency || "₹"}${Number(amount).toLocaleString("en-IN")}`;
  }

  function renderPricesMarkup(cake) {
    if (cake.prices && cake.prices.length) {
      return cake.prices
        .map(
          (p) =>
            `<span class="price-chip">${p.weight}: <strong>${formatPrice(p.price)}</strong></span>`
        )
        .join("");
    }
    return `<span class="price-chip custom-rate">${cake.customPriceLabel || "Rate according to flavour & size"}</span>`;
  }

  function createPlaceholderSvg(label) {
    return `
      <div class="cake-placeholder">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"></path>
          <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"></path>
          <path d="M2 21h20"></path>
        </svg>
        <span>${label}</span>
      </div>
    `;
  }

  function initBakeryDetails() {
    document.title = `${bakery.name} — 100% Eggless Custom Cake Catalog | Kota`;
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

    const zomatoUrl = bakery.zomatoUrl || "";
    ["hero-zomato-btn", "footer-zomato-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && zomatoUrl) {
        el.href = zomatoUrl;
      }
    });

    const swiggyUrl = bakery.swiggyUrl || "";
    ["hero-swiggy-btn", "footer-swiggy-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && swiggyUrl) {
        el.href = swiggyUrl;
      }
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

    if (ratingsStripEl && ratings) {
      ratingsStripEl.innerHTML = ratings
        .map((r) => `<span class="rating-pill">${r.platform}: <strong>${r.score}</strong></span>`)
        .join("");
    }

    if (highlightsGridEl && highlights) {
      highlightsGridEl.innerHTML = highlights
        .map(
          (h) => `
          <div class="highlight-card">
            <h3>${h.title}</h3>
            <p>${h.note}</p>
          </div>
        `
        )
        .join("");
    }

    if (rateCardGridEl && menuRates) {
      rateCardGridEl.innerHTML = menuRates
        .map(
          (item) => `
          <div class="rate-item">
            <div>
              <strong>${item.name}</strong>
              <span>${item.weight}</span>
            </div>
            <span class="rate-price">${formatPrice(item.price)}</span>
          </div>
        `
        )
        .join("");
    }

    const chips = [];
    if (bakery.owner) chips.push(`<span class="contact-chip">Owner: ${bakery.owner}</span>`);
    if (bakery.phoneDisplay) {
      const tel = bakery.phoneDisplay.replace(/\s+/g, "");
      chips.push(`<a class="contact-chip" href="tel:${tel}">Call / WhatsApp: ${bakery.phoneDisplay}</a>`);
    }
    if (bakery.secondaryPhoneDisplay) {
      const tel2 = bakery.secondaryPhoneDisplay.replace(/\s+/g, "");
      chips.push(`<a class="contact-chip" href="tel:${tel2}">Alt Phone: ${bakery.secondaryPhoneDisplay}</a>`);
    }
    if (bakery.instagramUrl) {
      chips.push(
        `<a class="contact-chip" href="${bakery.instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram: ${bakery.instagramHandle}</a>`
      );
    }
    if (bakery.zomatoUrl) {
      chips.push(
        `<a class="contact-chip" href="${bakery.zomatoUrl}" target="_blank" rel="noopener noreferrer">Order on Zomato (4.3 ★)</a>`
      );
    }
    if (bakery.swiggyUrl) {
      chips.push(
        `<a class="contact-chip" href="${bakery.swiggyUrl}" target="_blank" rel="noopener noreferrer">Order on Swiggy (4.4 ★)</a>`
      );
    }
    if (bakery.googleUrl) {
      chips.push(
        `<a class="contact-chip" href="${bakery.googleUrl}" target="_blank" rel="noopener noreferrer">Google Reviews (5.0 ★)</a>`
      );
    }
    contactChipsEl.innerHTML = chips.join("");

    if (addressListEl && bakery.addresses) {
      addressListEl.innerHTML = bakery.addresses
        .map((addr) => `<div class="address-item">📍 ${addr}</div>`)
        .join("");
    }

    footerCopyEl.textContent = `© ${new Date().getFullYear()} ${bakery.name}`;
    footerCityEl.textContent = `${bakery.city || ""} • 100% Eggless & Fresh`;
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
        cake.customPriceLabel || "",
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

      const pricesHtml = renderPricesMarkup(cake);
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
      ${cake.eggless ? '<span class="badge badge-eggless">100% Eggless</span>' : ""}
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
    lightboxPricesEl.innerHTML = renderPricesMarkup(cake);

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
