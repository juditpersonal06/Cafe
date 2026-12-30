// Populates and displays the order receipt/bill
function showReceipt(details) {
  const cart = getCart();
  if (cart.length === 0) return;

  const subtotal = calculateSubtotal(cart);
  const total = subtotal + APP_CONFIG.serviceFee;

  document.getElementById('receiptOrderId').textContent = `#${generateOrderId()}`;
  document.getElementById('receiptDate').textContent = `Date: ${new Date().toLocaleString()}`;
  document.getElementById('receiptName').textContent = details.name;
  document.getElementById('receiptPhone').textContent = details.phone;
  document.getElementById('receiptOrderType').textContent = details.orderType;
  document.getElementById('receiptAddress').textContent = details.address;
  document.getElementById('receiptPayment').textContent = details.payment;

  document.getElementById('receiptItemsBody').innerHTML = cart.map(item => {
    const customLine = item.customSummary
      ? `<small>${item.customSummary}</small>`
      : '';
    return `
      <tr>
        <td>${item.name}${customLine}</td>
        <td class="text-center">${item.qty}</td>
        <td class="text-right">${formatPrice(item.price * item.qty)}</td>
      </tr>
    `;
  }).join('');

  document.getElementById('receiptSubtotal').textContent = formatPrice(subtotal);
  document.getElementById('receiptDeliveryFee').textContent = formatPrice(APP_CONFIG.serviceFee);
  document.getElementById('receiptTotal').textContent = formatPrice(total);

  document.querySelector('.cart-summary').style.display = 'none';
  document.getElementById('emptyCart').style.display = 'none';
  document.getElementById('orderSuccess').style.display = 'none';
  document.getElementById('receiptView').style.display = 'block';
  // Show the order from the top, so the cart items stay visible above the receipt
  const sidebar = document.getElementById('cart');
  sidebar.scrollTop = 0;
  sidebar.scrollIntoView({ behavior: 'smooth' });
}
