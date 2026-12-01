(function () {
  const config = window.TT17_CONFIG;
  const whatsappUrl = "https://wa.me/" + config.whatsappNumber;
  const base = document.body.dataset.base || ".";
  const page = document.body.dataset.page || "home";
  const path = (file) => base + "/" + file;
  const money = (value) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
  const external = (url) => 'target="_blank" rel="noopener noreferrer" href="' + url + '"';
  const displayPhone = () => config.whatsappNumber.replace(/^62/, "0").replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");

  function renderHeader() {
    const header = document.querySelector("#site-header");
    if (!header) return;
    const links = [
      ["Home", "index.html", "home"], ["About", "pages/about.html", "about"],
      ["Menu", "pages/menu.html", "menu"], ["Order", "pages/order.html", "order"],
      ["Space", "pages/space.html", "space"], ["Contact", "pages/contact.html", "contact"]
    ];
    const nav = links.map(([label, href, id]) => '<a href="' + path(href) + '"' + (page === id ? ' aria-current="page"' : "") + ">" + label + "</a>").join("");
    header.innerHTML = '<div class="topbar"><a class="brand" href="' + path("index.html") + '" aria-label="TEH TARIK 17 Home"><img class="brand-logo" src="' + path("images/teh-tarik-17-logo.jpeg") + '" alt="Logo TEH TARIK 17"><span class="brand-name">TEH TARIK <b>17</b><small>TEA, PULLED WITH CARE</small></span></a>' +
      '<nav class="desktop-nav" aria-label="Navigasi utama">' + nav + '</nav><div class="nav-actions"><a class="cart-link" href="' + path("pages/order.html") + '" aria-label="View Cart, 0 items" title="View Cart"><i class="bi bi-bag"></i><span class="cart-count" data-cart-count>0</span><span class="cart-label">View Cart</span></a><a class="profile-link" href="' + path("pages/profile.html") + '" aria-label="Profile"><i class="bi bi-person-circle"></i></a><a class="button button-dark nav-order" href="' + path("pages/order.html") + '">Order Now <i class="bi bi-arrow-up-right"></i></a><button class="menu-toggle" type="button" aria-label="Buka menu" aria-expanded="false"><span></span><span></span></button></div></div>' +
      '<div class="mobile-menu" aria-hidden="true"><nav aria-label="Navigasi mobile">' + nav + '</nav><a class="button button-light" href="' + path("pages/order.html") + '">Order Now <i class="bi bi-arrow-up-right"></i></a><div class="mobile-menu-note">Every Sip Has Its Own Story.</div></div>';
  }

  function socialLinks() {
    return '<a ' + external(whatsappUrl) + ' aria-label="WhatsApp TEH TARIK 17"><i class="bi bi-whatsapp"></i></a>' +
      config.instagram.map((item, index) => '<a ' + external(item.url) + ' aria-label="Instagram ' + item.username + '"><i class="bi bi-instagram"></i></a>').join("") +
      '<a ' + external(config.tiktok.url) + ' aria-label="TikTok ' + config.tiktok.username + '"><i class="bi bi-tiktok"></i></a>';
  }

  function renderFooter() {
    const footer = document.querySelector("#site-footer");
    if (!footer) return;
    footer.innerHTML = '<div class="footer-main"><div class="footer-brand"><a class="brand brand-footer" href="' + path("index.html") + '" aria-label="TEH TARIK 17 Home"><img class="brand-logo" src="' + path("images/teh-tarik-17-logo.jpeg") + '" alt="Logo TEH TARIK 17"><span class="brand-name">TEH TARIK <b>17</b><small>TEA, PULLED WITH CARE</small></span></a><p>' + config.tagline + '<br>Nikmati kelezatan dalam setiap tarikan.</p><div class="social-row">' + socialLinks() + '</div></div>' +
      '<div class="footer-col"><h3>Explore</h3><a href="' + path("pages/menu.html") + '">Our Menu</a><a href="' + path("pages/order.html") + '">Reservation & Order</a><a href="' + path("pages/space.html") + '">Our Space</a><a href="' + path("pages/about.html") + '">Our Story</a><a href="' + path("pages/profile.html") + '">Profile</a></div>' +
      '<div class="footer-col footer-contact"><h3>Say hello</h3><a ' + external(whatsappUrl) + '><i class="bi bi-whatsapp"></i> ' + displayPhone() + '</a>' +
      config.instagram.map((item) => '<a ' + external(item.url) + '><i class="bi bi-instagram"></i> ' + item.username + '</a>').join("") +
      '<a ' + external(config.tiktok.url) + '><i class="bi bi-tiktok"></i> ' + config.tiktok.username + '</a><a ' + external(config.mapsUrl) + '><i class="bi bi-geo-alt"></i> ' + config.address + '</a><span><i class="bi bi-clock"></i> ' + config.hours + '</span></div></div>' +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' TEH TARIK 17. Made with care.</span><span>Freshly pulled, always.</span></div>';
  }

  function updateCartCount() {
    const count = window.TT17Cart.count();
    document.querySelectorAll("[data-cart-count]").forEach((el) => { el.textContent = count; });
    document.querySelectorAll(".cart-link").forEach((el) => { el.setAttribute("aria-label", "View Cart, " + count + " items"); });
  }

  function toast(message) {
    let node = document.querySelector(".toast");
    if (!node) {
      node = document.createElement("div");
      node.className = "toast";
      node.setAttribute("role", "status");
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.classList.add("is-visible");
    window.clearTimeout(node.timeout);
    node.timeout = window.setTimeout(() => node.classList.remove("is-visible"), 2400);
  }

  function productCard(product, compact) {
    return '<article class="product-card reveal" data-category="' + product.category + '"><a class="product-image" href="' + path("pages/menu.html") + '" aria-label="' + product.name + '"><img src="' + path("images/products/" + product.image) + '" alt="' + product.name + '" loading="lazy">' + (product.label ? '<span class="product-label">' + product.label + '</span>' : "") + '</a><div class="product-info"><div><h3>' + product.name + '</h3><p>' + product.description + '</p></div><div class="product-bottom"><strong>' + money(product.price) + '</strong><button class="icon-button add-product" type="button" data-add="' + product.id + '" aria-label="Tambah ' + product.name + ' ke keranjang"><i class="bi bi-plus-lg"></i></button></div></div></article>';
  }

  function renderProducts() {
    document.querySelectorAll("[data-product-grid]").forEach((grid) => {
      const count = Number(grid.dataset.limit) || window.TT17_PRODUCTS.length;
      grid.innerHTML = window.TT17_PRODUCTS.slice(0, count).map((product) => productCard(product)).join("");
    });
  }

  function renderOrder() {
    const list = document.querySelector("[data-order-items]");
    if (!list) return;
    const items = window.TT17Cart.details();
    if (!items.length) {
      list.innerHTML = '<div class="empty-cart"><span class="empty-icon"><i class="bi bi-cup-hot"></i></span><h3>Keranjangmu masih kosong.</h3><p>Pilih minuman favoritmu untuk memulai.</p><a class="button button-dark" href="' + path("pages/menu.html") + '">Jelajahi menu</a></div>';
    } else {
      list.innerHTML = items.map((item) => '<article class="order-item"><img src="' + path("images/products/" + item.image) + '" alt="' + item.name + '"><div class="order-item-info"><h3>' + item.name + '</h3><span>' + money(item.price) + '</span><div class="quantity-control"><button type="button" data-quantity="' + item.id + '" data-delta="-1" aria-label="Kurangi">−</button><span>' + item.quantity + '</span><button type="button" data-quantity="' + item.id + '" data-delta="1" aria-label="Tambah">+</button></div></div><strong>' + money(item.subtotal) + '</strong><button class="remove-item" type="button" data-remove="' + item.id + '" aria-label="Hapus ' + item.name + '"><i class="bi bi-trash3"></i></button></article>').join("");
    }
    const subtotal = window.TT17Cart.total();
    document.querySelectorAll("[data-cart-total]").forEach((el) => { el.textContent = money(subtotal); });
    const delivery = document.querySelector("#fulfillment");
    const addressField = document.querySelector("#delivery-address-wrap");
    if (delivery && addressField) addressField.hidden = delivery.value !== "delivery";
  }

  function initContact() {
    document.querySelectorAll("[data-contact-channels]").forEach((container) => {
      const channels = [
        { label: "WhatsApp", value: displayPhone(), icon: "bi-whatsapp", url: whatsappUrl + "?text=" + encodeURIComponent(config.whatsappMessage) },
        { label: "Instagram", value: config.instagram[0].username, icon: "bi-instagram", url: config.instagram[0].url },
        { label: "TikTok", value: config.tiktok.username, icon: "bi-tiktok", url: config.tiktok.url }
      ];
      container.innerHTML = channels.map((item) => '<a class="contact-channel reveal" ' + external(item.url) + '><span class="contact-channel-icon"><i class="bi ' + item.icon + '"></i></span><span class="contact-channel-copy"><small>' + item.label + '</small><strong>' + item.value + '</strong></span><i class="bi bi-arrow-up-right contact-channel-arrow"></i></a>').join("");
    });
    document.querySelectorAll("[data-contact-whatsapp]").forEach((link) => {
      link.href = whatsappUrl + "?text=" + encodeURIComponent(config.whatsappMessage);
    });
    document.querySelectorAll("[data-contact-number]").forEach((el) => { el.textContent = displayPhone(); });
    document.querySelectorAll("[data-contact-instagram]").forEach((container) => {
      container.innerHTML = config.instagram.map((item) => '<a ' + external(item.url) + '><i class="bi bi-instagram"></i><span>' + item.username + '</span><i class="bi bi-arrow-up-right"></i></a>').join("");
    });
    document.querySelectorAll("[data-contact-tiktok]").forEach((container) => {
      container.innerHTML = '<a ' + external(config.tiktok.url) + '><i class="bi bi-tiktok"></i><span>' + config.tiktok.username + '</span><i class="bi bi-arrow-up-right"></i></a>';
    });
    document.querySelectorAll("[data-contact-social-cards]").forEach((container) => {
      const accounts = config.instagram.map((item) => ({ icon: "bi-instagram", username: item.username, url: item.url }));
      accounts.push({ icon: "bi-tiktok", username: config.tiktok.username, url: config.tiktok.url });
      container.innerHTML = accounts.map((item) => '<a class="social-card contact-social-card reveal" ' + external(item.url) + '><i class="bi ' + item.icon + '"></i><span>' + item.username + '</span><i class="bi bi-arrow-up-right"></i></a>').join("");
    });
    document.querySelectorAll("[data-contact-address]").forEach((el) => { el.textContent = config.address; });
    document.querySelectorAll("[data-contact-maps]").forEach((link) => { link.href = config.mapsUrl; });
    document.querySelectorAll("[data-contact-hours]").forEach((el) => { el.textContent = config.hours; });
    const form = document.querySelector("[data-contact-form]");
    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const values = new FormData(form);
        const message = [
          "Halo TEH TARIK 17, saya ingin menghubungi:",
          "",
          "Nama: " + String(values.get("fullName") || "").trim(),
          "Email: " + String(values.get("email") || "").trim(),
          "Subjek: " + String(values.get("subject") || "").trim(),
          "",
          "Pesan:",
          String(values.get("message") || "").trim()
        ].join("\n");
        window.open(whatsappUrl + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
      });
    }
  }

  function initProfile() {
    const form = document.querySelector("#profile-form");
    if (!form) return;
    const fields = ["name", "email", "phone"];
    try {
      const data = JSON.parse(localStorage.getItem("tt17-profile-v1") || "{}");
      fields.forEach((field) => { if (data[field]) form.elements[field].value = data[field]; });
      document.querySelector("[data-profile-summary]").textContent = data.name || "Tea lover";
    } catch (error) {
      console.error("Profil browser tidak dapat dibaca.", error);
    }
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = Object.fromEntries(fields.map((field) => [field, form.elements[field].value.trim()]));
      localStorage.setItem("tt17-profile-v1", JSON.stringify(data));
      document.querySelector("[data-profile-summary]").textContent = data.name || "Tea lover";
      toast("Informasi profil tersimpan di browser ini.");
    });
    const history = document.querySelector("[data-order-history]");
    if (history) {
      const latest = JSON.parse(localStorage.getItem("tt17-order-history-v1") || "[]");
      history.innerHTML = latest.length ? latest.map((order) => '<div class="history-row"><div><strong>' + order.date + '</strong><span>' + order.items + '</span></div><b>' + money(order.total) + '</b></div>').join("") : '<p class="muted">Riwayat pesanan akan muncul setelah pesanan dikirim melalui WhatsApp dari browser ini.</p>';
    }
  }

  function initOrderForm() {
    const form = document.querySelector("#checkout-form");
    if (!form) return;
    form.elements.fulfillment.addEventListener("change", renderOrder);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const items = window.TT17Cart.details();
      if (!items.length) { toast("Tambahkan minuman ke keranjang terlebih dahulu."); return; }
      if (!form.reportValidity()) return;
      const values = new FormData(form);
      const customer = values.get("customer").trim();
      const phone = values.get("phone").trim();
      const fulfillment = values.get("fulfillment");
      const address = values.get("address").trim();
      const notes = values.get("notes").trim() || "-";
      if (fulfillment === "delivery" && !address) { form.elements.address.reportValidity(); return; }
      const lines = items.map((item) => "- " + item.name + " x" + item.quantity + " — " + money(item.subtotal));
      const total = window.TT17Cart.total();
      const message = ["Halo TEH TARIK 17, saya ingin memesan:", "", "Nama: " + customer, "WhatsApp pelanggan: " + phone, "Pesanan:", ...lines, "", "Pengambilan: " + (fulfillment === "pickup" ? "Ambil sendiri" : "Antar ke " + address), "Catatan: " + notes, "Total: " + money(total)].join("\n");
      try {
        const history = JSON.parse(localStorage.getItem("tt17-order-history-v1") || "[]");
        history.unshift({ date: new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(new Date()), items: items.map((item) => item.name + " ×" + item.quantity).join(", "), total: total });
        localStorage.setItem("tt17-order-history-v1", JSON.stringify(history.slice(0, 10)));
      } catch (error) {
        console.error("Riwayat pesanan tidak dapat disimpan di browser.", error);
      }
      window.open(whatsappUrl + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    });
  }

  function initFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll(".product-card[data-category]");
    buttons.forEach((button) => button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      cards.forEach((card) => { card.hidden = button.dataset.filter !== "all" && button.dataset.filter !== card.dataset.category; });
    }));
  }

  function initNav() {
    const toggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".mobile-menu");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    });
    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      document.body.classList.remove("menu-open");
    }));
  }

  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { elements.forEach((el) => el.classList.add("is-visible")); return; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    elements.forEach((el) => observer.observe(el));
  }

  renderHeader();
  renderFooter();
  renderProducts();
  initContact();
  initProfile();
  initNav();
  initFilters();
  renderOrder();
  initOrderForm();
  updateCartCount();
  window.addEventListener("tt17:cartchange", () => { updateCartCount(); renderOrder(); });
  document.addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    const quantity = event.target.closest("[data-quantity]");
    const remove = event.target.closest("[data-remove]");
    if (add) {
      window.TT17Cart.add(add.dataset.add);
      toast("Ditambahkan ke keranjang.");
    }
    if (quantity) {
      const current = window.TT17Cart.read().find((item) => item.id === quantity.dataset.quantity);
      window.TT17Cart.setQuantity(quantity.dataset.quantity, (current ? current.quantity : 0) + Number(quantity.dataset.delta));
    }
    if (remove) window.TT17Cart.remove(remove.dataset.remove);
  });
  initReveal();
})();
