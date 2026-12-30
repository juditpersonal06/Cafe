// localStorage read, write, and clear helpers
function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(APP_CONFIG.cartStorageKey));
    return Array.isArray(cart) ? cart : [];
  } catch (e) {
    return []; // corrupted data: start with an empty cart instead of breaking the page
  }
}

function saveCart(cart) {
  localStorage.setItem(APP_CONFIG.cartStorageKey, JSON.stringify(cart));
  updateCartBadge();
}

function clearCartStorage() {
  localStorage.removeItem(APP_CONFIG.cartStorageKey);
  updateCartBadge();
}
