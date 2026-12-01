(function () {
  const KEY = "tt17-cart-v1";

  function read() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(value) ? value.filter((item) => item && typeof item.id === "string" && Number.isFinite(item.quantity) && item.quantity > 0) : [];
    } catch (error) {
      console.error("Keranjang tidak dapat dibaca dari penyimpanan browser.", error);
      return [];
    }
  }

  function save(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("tt17:cartchange", { detail: items }));
  }

  function add(id, quantity) {
    const product = window.TT17_PRODUCTS.find((item) => item.id === id);
    if (!product) throw new Error("Produk tidak ditemukan: " + id);
    const items = read();
    const existing = items.find((item) => item.id === id);
    if (existing) existing.quantity += quantity || 1;
    else items.push({ id: id, quantity: quantity || 1 });
    save(items);
  }

  function setQuantity(id, quantity) {
    const items = read().filter((item) => item.id !== id || quantity > 0);
    const existing = items.find((item) => item.id === id);
    if (existing) existing.quantity = quantity;
    save(items);
  }

  function remove(id) {
    save(read().filter((item) => item.id !== id));
  }

  function clear() {
    save([]);
  }

  function details() {
    return read().map((entry) => {
      const product = window.TT17_PRODUCTS.find((item) => item.id === entry.id);
      return product ? Object.assign({}, product, { quantity: entry.quantity, subtotal: product.price * entry.quantity }) : null;
    }).filter(Boolean);
  }

  window.TT17Cart = {
    read: read,
    details: details,
    add: add,
    setQuantity: setQuantity,
    remove: remove,
    clear: clear,
    count: function () { return read().reduce((sum, item) => sum + item.quantity, 0); },
    total: function () { return details().reduce((sum, item) => sum + item.subtotal, 0); }
  };
})();
