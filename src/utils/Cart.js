const KEY = "cart";

export function getCart() {
  try {
    const items = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(items) ? items : [];
  } catch (e) {
    return [];
  }
}

export function saveCart(items) {
  try {
    const clean = items.map((i) => ({
      productId: i.productId,
      name: i.name,
      price: i.price,
      image: i.image,
      stock: i.stock,
      quantity: i.quantity,
    }));
    localStorage.setItem(KEY, JSON.stringify(clean));
  } catch (e) {
    console.error("บันทึกรถเข็นไม่สำเร็จ", e);
  }
}

export function getQuantity(productId) {
  const item = getCart().find((i) => i.productId === productId);
  return item ? item.quantity : 0;
}

export function addItem(product, quantity) {
  const items = getCart();
  const found = items.find((i) => i.productId === product._id);

  if (found) {
    found.name = product.name;
    found.price = product.price;
    found.image = product.image;
    found.stock = product.stock;
    found.quantity = Math.min(found.quantity + quantity, product.stock);
  } else {
    items.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: product.stock,
      quantity: Math.min(quantity, product.stock),
    });
  }

  saveCart(items);
}
