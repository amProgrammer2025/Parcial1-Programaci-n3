import type { Product } from "../types/product.ts";


// Nueva interfaz para cada uno de los items en el carrito
// Igual que un Producto, solo que con una propiedad que indica
// cantidad
export interface CartItem extends Product {
  quantity: number;
}

// Los items del carrito
export interface Cart {
  items: CartItem[];
}

const CART_KEY = "foodstore_cart";

/**
 * Obtiene el carrito actual desde localStorage
 */

export function getCart(): Cart {
  const cartData = localStorage.getItem(CART_KEY);
  return cartData ? JSON.parse(cartData) : { items: [] };
}

/**
 * Guarda el carrito en localStorage
 */
function saveCart(cart: Cart): void {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/**
 * Agrega un producto al carrito
 */
export function addToCart(product: Product, quantity: number = 1): void {
  const cart = getCart();
  const existingItem = cart.items.find((item) => item.id === product.id);

  if (existingItem) {
    // Si el producto ya existe, aumentar la cantidad
    existingItem.quantity += quantity;
  } else {
    // Si es nuevo, agregarlo al carrito
    const cartItem: CartItem = {
      ...product,
      quantity,
    };
    cart.items.push(cartItem);
  }

  saveCart(cart);
}

/**
 * Obtiene la cantidad total de items en el carrito
 */
export function getCartItemCount(): number {
  const cart = getCart();
  return cart.items.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Elimina un producto del carrito por su ID
 */
export function removeFromCart(productId: number): void {
  const cart = getCart();
  /**
   * El método .filter() recorre cada item del array cart.items y 
   * crea un nuevo array con solo los elementos que cumplan 
   * una condición (item.id !== productId)
   */
  cart.items = cart.items.filter((item) => item.id !== productId);
  saveCart(cart);
}

/**
 * Actualiza la cantidad de un producto en el carrito
 */
export function updateCartItemQuantity(productId: number, newQuantity: number): void {
  const cart = getCart();
  const item = cart.items.find((item) => item.id === productId);

  if (item) {
    item.quantity = newQuantity;
    saveCart(cart);
  }
}

/**
 * Vacía el carrito
 */
export function clearCart(): void {
  localStorage.removeItem(CART_KEY);
}