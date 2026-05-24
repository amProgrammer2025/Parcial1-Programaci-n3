
import { getCart, removeFromCart, updateCartItemQuantity } from "../../../utils/cartUtil.ts";

/**
 * Renderiza los items del carrito
 */

function renderCartItems(): void {
  const container = document.getElementById("cart-container");

  if (!container) {
    console.error("Contenedor del carrito no encontrado");
    return;
  }

  const cart = getCart();

  // Si el carrito está vacío
  if (cart.items.length === 0) {
    container.innerHTML = `
      <p>Tu carrito está vacío</p>
      <a href="../home/home.html">Ir al catálogo</a>
    `;
    // Limpiar el resumen
    renderCartSummary();
    return;
  }

  // Limpiar el contenedor
  container.innerHTML = "";

  // Crear tabla de items
  const table = document.createElement("table");
  table.innerHTML = `
    <thead>
      <tr>
        <th>Producto</th>
        <th>Precio</th>
        <th>Cantidad</th>
        <th>Subtotal</th>
        <th>Acciones</th>
      </tr>
    </thead>
    <tbody id="cart-items-body">
    </tbody>
  `;

  container.appendChild(table);

  const tbody = document.getElementById("cart-items-body");

  if (!tbody) return;

  // Renderizar cada item
  cart.items.forEach((item) => {
    const subtotal = item.precio * item.quantity;
    const row = document.createElement("tr");
    row.id = `cart-item-${item.id}`;

    row.innerHTML = `
      <td>${item.nombre}</td>
      <td>$${item.precio}</td>
      <td>
        <input 
          type="number" 
          min="1" 
          value="${item.quantity}" 
          class="quantity-input" 
          data-product-id="${item.id}"
        />
      </td>
      <td>$${subtotal}</td>
      <td>
        <button class="remove-btn" data-product-id="${item.id}">
          Eliminar
        </button>
      </td>
    `;

    tbody.appendChild(row);
  });

  // Agregar event listeners
  attachCartEventListeners();
  renderCartSummary();
}

/**
 * Renderiza el resumen del carrito (total, botones de acción)
 */
function renderCartSummary(): void {
  const summaryContainer = document.getElementById("cart-summary");

  if (!summaryContainer) return;

  const cart = getCart();

  if (cart.items.length === 0) {
    summaryContainer.innerHTML = "";
    return;
  }

  // Calcular subtotal
  const subtotal = cart.items.reduce(
    (total, item) => total + item.precio * item.quantity,
    0
  );

  // Calcular impuestos (10%)
  const taxes = subtotal * 0.1;

  // Calcular total
  const total = subtotal + taxes;

  summaryContainer.innerHTML = `
    <div class="summary">
      <p>Subtotal: $${subtotal.toFixed(2)}</p>
      <p>Impuestos (10%): $${taxes.toFixed(2)}</p>
      <h3>Total: $${total.toFixed(2)}</h3>
      <button class="checkout-btn">Proceder al pago</button>
      <button class="clear-cart-btn">Vaciar carrito</button>
    </div>
  `;

  // Agregar event listeners a los botones del resumen
  const clearButton = document.querySelector(".clear-cart-btn");
  const checkoutButton = document.querySelector(".checkout-btn");

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      if (confirm("¿Estás seguro de que deseas vaciar el carrito?")) {
        clearCartHandler();
      }
    });
  }

  if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
      alert("Funcionalidad de pago aún no implementada");
    });
  }
}

/**
 * Agrega event listeners a los botones del carrito
 */
function attachCartEventListeners(): void {
  // Event listeners para los botones de eliminar
  const removeButtons = document.querySelectorAll(".remove-btn");
  removeButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const target = event.target as HTMLButtonElement;
      const productId = parseInt(target.getAttribute("data-product-id") || "0", 10);
      removeFromCartHandler(productId);
    });
  });

  // Event listeners para los inputs de cantidad
  const quantityInputs = document.querySelectorAll(".quantity-input");
  quantityInputs.forEach((input) => {
    input.addEventListener("change", (event) => {
      const target = event.target as HTMLInputElement;
      const productId = parseInt(target.getAttribute("data-product-id") || "0", 10);
      const newQuantity = parseInt(target.value, 10);

      if (newQuantity <= 0) {
        removeFromCartHandler(productId);
      } else {
        updateQuantityHandler(productId, newQuantity);
      }
    });
  });
}

/**
 * Maneja la eliminación de un producto del carrito
 */
function  removeFromCartHandler(productId: number): void {
  removeFromCart(productId);
  renderCartItems();
}

/**
 * Maneja la actualización de cantidad
 */
function updateQuantityHandler(productId: number, newQuantity: number): void {
  updateCartItemQuantity(productId, newQuantity);
  renderCartItems();
}

/**
 * Maneja el vaciado del carrito
 */
function clearCartHandler(): void {
  localStorage.removeItem("foodstore_cart");
  renderCartItems();
}

// Ejecutar cuando el DOM esté cargado
document.addEventListener("DOMContentLoaded", () => {
  renderCartItems();
});