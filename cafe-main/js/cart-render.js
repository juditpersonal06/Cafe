// Renders cart items (with chosen serving options) and order summary totals
function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartLayout = document.getElementById('cartLayout');
  const emptyCart = document.getElementById('emptyCart');
  const receiptView = document.getElementById('receiptView');
  const orderSuccess = document.getElementById('orderSuccess');
  const summaryPanel = document.querySelector('.cart-summary');
  const subtotalEl = document.getElementById('subtotal');
  const deliveryFeeEl = document.getElementById('deliveryFee');
  const totalAmountEl = document.getElementById('totalAmount');

  if (!cartItemsEl || !cartLayout || !emptyCart) return;

  const cart = getCart();
  if (receiptView) receiptView.style.display = 'none';
  if (orderSuccess) orderSuccess.style.display = 'none';
  if (summaryPanel) summaryPanel.style.display = '';

  if (cart.length === 0) {
    cartLayout.style.display = 'none';
    emptyCart.style.display = 'block';
    return;
  }

  emptyCart.style.display = 'none';
  cartLayout.style.display = 'flex';

  cartItemsEl.innerHTML = cart.map(item => {
    const key = item.cartKey || String(item.id);
    const customHtml = item.customSummary
      ? `<span class="cart-item-custom">${item.customSummary}</span>`
      : '';
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          ${customHtml}
          <span class="cart-item-price">${formatPrice(item.price)}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn decrease-btn" data-key="${key}" type="button" aria-label="Decrease quantity">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn increase-btn" data-key="${key}" type="button" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `;
  }).join('');

  const subtotal = calculateSubtotal(cart);
  const total = subtotal + APP_CONFIG.serviceFee;

  subtotalEl.textContent = formatPrice(subtotal);
  deliveryFeeEl.textContent = formatPrice(APP_CONFIG.serviceFee);
  totalAmountEl.textContent = formatPrice(total);
  document.getElementById('checkReceiptBtn').textContent = `Check Receipt · ${formatPrice(total)}`;
}
