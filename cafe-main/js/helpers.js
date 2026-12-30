// Small reusable formatting and calculation helpers
function formatPrice(amount) {
  return `${APP_CONFIG.currency}${amount}`;
}

function calculateSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

const CATEGORY_LABELS = {
  coffee: 'Coffee',
  tea: 'Tea & Matcha',
  bakery: 'Bakery',
  snacks: 'Sandwiches & Snacks'
};

// Index of the pre-selected choice: the first free one, so the default matches the card price
function defaultChoiceIndex(group) {
  return Math.max(0, group.choices.findIndex(c => c.extra === 0));
}

function generateOrderId() {
  return APP_CONFIG.orderPrefix + Math.floor(100000 + Math.random() * 900000);
}
