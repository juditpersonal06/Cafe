// Entry point: initializes every module on page load
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  initFilter();
  initSearch();
  initCustomizeModal();
  initMenuEvents();
  initHoverVideo();
  renderMenu();
  initCartEvents();
  initPhoneValidation();
  renderCart();
  initCheckout();
});
