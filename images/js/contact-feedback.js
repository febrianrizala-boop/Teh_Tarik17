(function () {
  const form = document.querySelector("[data-feedback-form]");
  if (!form) return;

  const nameField = form.elements.fullName;
  const emailField = form.elements.email;
  const messageField = form.elements.message;
  const count = document.querySelector("[data-feedback-count]");
  const status = document.querySelector("[data-feedback-status]");
  const fallbackLink = document.querySelector("[data-feedback-whatsapp-link]");
  const productOptions = form.querySelector("[data-feedback-product-options]");
  const base = document.body.dataset.base || ".";
  const groups = {
    products: form.querySelector('[data-feedback-group="products"]'),
    aspects: Array.from(form.querySelectorAll('[data-feedback-group="aspects"]'))
  };
  const errors = {
    products: form.querySelector('[data-feedback-error="products"]'),
    aspects: form.querySelector('[data-feedback-error="aspects"]')
  };

  function renderProductOptions() {
    if (!productOptions) return;
    if (!Array.isArray(window.TT17_PRODUCTS)) {
      console.error("Data produk TEH TARIK 17 tidak tersedia.");
      return;
    }
    productOptions.innerHTML = window.TT17_PRODUCTS.map((product) => {
      const imagePath = base + "/images/products/" + product.image;
      return '<label class="feedback-option feedback-product-option">' +
        '<input type="checkbox" name="products[]" value="' + product.name + '">' +
        '<span class="feedback-check" aria-hidden="true"><i class="bi bi-check2"></i></span>' +
        '<img src="' + imagePath + '" alt="' + product.name + '" loading="lazy">' +
        '<span class="feedback-option-text">' + product.name + '</span>' +
        '</label>';
    }).join("");
  }

  function updateCount() {
    const characters = messageField.value.length;
    count.textContent = characters + " karakter";
  }

  function showStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state || "success";
    status.hidden = false;
  }

  function clearStatus() {
    status.textContent = "";
    status.hidden = true;
    status.removeAttribute("data-state");
    fallbackLink.hidden = true;
  }

  function selectedValues(name) {
    return Array.from(form.querySelectorAll('input[name="' + name + '"]:checked')).map((input) => input.value);
  }

  function resetGroupError(groupName) {
    errors[groupName].hidden = true;
    const groupElements = Array.isArray(groups[groupName]) ? groups[groupName] : [groups[groupName]];
    groupElements.forEach((group) => group.setAttribute("aria-invalid", "false"));
  }

  function validateGroup(groupName, message) {
    const selected = selectedValues(groupName + "[]");
    errors[groupName].hidden = selected.length > 0;
    const groupElements = Array.isArray(groups[groupName]) ? groups[groupName] : [groups[groupName]];
    groupElements.forEach((group) => group.setAttribute("aria-invalid", String(selected.length === 0)));
    if (!selected.length) errors[groupName].textContent = message;
    return selected;
  }

  function feedbackMessage(values) {
    return [
      "Halo TEH TARIK 17, saya ingin menyampaikan kritik dan saran.",
      "",
      "Nama Lengkap: " + nameField.value.trim(),
      "Email: " + emailField.value.trim(),
      "",
      "Produk yang dikritik:",
      ...values.products.map((product) => "- " + product),
      "",
      "Aspek yang dikritik:",
      ...values.aspects.map((aspect) => "- " + aspect),
      "",
      "Kritik dan Saran:",
      messageField.value.trim()
    ].join("\n");
  }

  messageField.addEventListener("input", function () {
    messageField.setCustomValidity("");
    updateCount();
    clearStatus();
  });
  form.addEventListener("input", clearStatus);
  renderProductOptions();
  form.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.addEventListener("change", function () {
      const groupName = input.name === "products[]" ? "products" : "aspects";
      if (selectedValues(input.name).length) resetGroupError(groupName);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearStatus();

    nameField.setCustomValidity(nameField.value.trim() ? "" : "Silakan isi nama lengkap Anda.");
    messageField.setCustomValidity(messageField.value.trim().length >= 10 ? "" : "Kritik dan saran harus berisi minimal 10 karakter.");
    if (!form.reportValidity()) return;

    const values = {
      products: validateGroup("products", "Pilih minimal satu produk."),
      aspects: validateGroup("aspects", "Pilih minimal satu aspek kritik.")
    };
    if (!values.products.length || !values.aspects.length) {
      const firstInvalidGroup = !values.products.length ? groups.products : groups.aspects[0];
      const firstCheckbox = firstInvalidGroup.querySelector('input[type="checkbox"]');
      if (firstCheckbox) firstCheckbox.focus();
      return;
    }

    const config = window.TT17_CONFIG;
    if (!config || !config.whatsappNumber) {
      showStatus("WhatsApp TEH TARIK 17 belum dikonfigurasi. Pesan Anda belum dikirim; silakan coba lagi nanti.", "error");
      return;
    }

    const url = "https://wa.me/" + config.whatsappNumber + "?text=" + encodeURIComponent(feedbackMessage(values));
    fallbackLink.href = url;
    const whatsappWindow = window.open(url, "_blank");
    if (!whatsappWindow) {
      showStatus("WhatsApp tidak dapat dibuka otomatis. Formulir belum terkirim; gunakan tautan di bawah untuk membuka WhatsApp.", "error");
      fallbackLink.hidden = false;
      return;
    }
    whatsappWindow.opener = null;
    form.reset();
    nameField.setCustomValidity("");
    messageField.setCustomValidity("");
    Object.keys(groups).forEach(resetGroupError);
    updateCount();
    showStatus("Terima kasih! Kritik dan saran Anda sangat berarti bagi TEH TARIK 17. Pesan telah disiapkan di WhatsApp; tekan Kirim di WhatsApp agar kami menerimanya.");
  });

  updateCount();
})();
