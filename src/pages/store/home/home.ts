import { PRODUCTS } from "../../../data/data.ts"
import { getCategories } from "../../../data/data.ts";
import { addToCart } from "../../../utils/cartUtil.ts";
import type { Product } from "../../../types/product.ts";

let currentSearchTerm: string = "";
let currentCategoryFilters: number[] = [];

/**
 * Renderiza las categorías disponibles como checkboxes
 */
function renderCategories(): void {
  const categoriesList = document.getElementById("categories-list");

  if (!categoriesList) return;

  categoriesList.innerHTML = "";

  const categories = getCategories();

  categories.forEach((category) => {
    const label = document.createElement("label");
    label.className = "category-checkbox";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = category.id.toString();

    checkbox.addEventListener("change", () => {
      handleCategoryChange();
    });

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(category.nombre));

    categoriesList.appendChild(label);
  });
}

/**
 * Maneja el cambio en los filtros de categoría
 */
function handleCategoryChange(): void {
  const checkboxes = document.querySelectorAll(
    ".category-checkbox input[type='checkbox']"
  );

  currentCategoryFilters = Array.from(checkboxes)
    .filter((checkbox) => (checkbox as HTMLInputElement).checked)
    .map((checkbox) => parseInt((checkbox as HTMLInputElement).value, 10));

  filterAndRenderProducts();
}

/**
 * Maneja la búsqueda en tiempo real
 */
function handleSearch(event: Event): void {
  const input = event.target as HTMLInputElement;
  currentSearchTerm = input.value.toLowerCase().trim();
  filterAndRenderProducts();
}

/**
 * Filtra los productos según búsqueda y categorías
 */
function getFilteredProducts(): Product[] {
  return PRODUCTS.filter((product) => { 
    // Filtro por búsqueda (nombre)
    const matchesSearch =
      currentSearchTerm === "" ||
      product.nombre.toLowerCase().includes(currentSearchTerm);

    // Filtro por categoría
    const matchesCategory =
      currentCategoryFilters.length === 0 ||
      product.categorias.some((cat) =>
        currentCategoryFilters.includes(cat.id) 
      );

    return matchesSearch && matchesCategory;
  });
}

/**
 * Renderiza los productos filtrados
 */
function filterAndRenderProducts(): void {
  const container = document.getElementById("catalogo-container");

  if (!container) {
    console.error("Contenedor de productos no encontrado");
    return;
  }

  const filteredProducts = getFilteredProducts();

  // Limpiar el contenedor
  container.innerHTML = "";

  // Si no hay productos, mostrar contenedor vacío
  if (filteredProducts.length === 0) {
    container.innerHTML = `<p>No se encontraron productos que coincidan con los filtros.</p>`;
    return;
  }

  // Iterar sobre los productos filtrados
  filteredProducts.forEach((product) => {
    const productElement = document.createElement("div");
    productElement.className = "product";
    productElement.id = `product-${product.id}`;

    productElement.innerHTML = `
      <h3>${product.nombre}</h3>
      <p>${product.descripcion}</p>
      <p>Precio: $${product.precio}</p>
      <p>Stock: ${product.stock}</p>
      <p>Disponible: ${product.disponible ? "Sí" : "No"}</p>
      <button 
        class="add-to-cart-btn" 
        data-product-id="${product.id}"
        ${!product.disponible ? "disabled" : ""}
      >
        ${product.disponible ? "Agregar al carrito" : "No disponible"}
      </button>
    `;

    container.appendChild(productElement);
  });

  // Agregar event listeners a los botones
  attachAddToCartListeners();
}

/**
 * Agrega event listeners a los botones de "Agregar al carrito"
 */
function attachAddToCartListeners(): void {
  const buttons = document.querySelectorAll(".add-to-cart-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const target = event.target as HTMLButtonElement;
      const productId = parseInt(target.getAttribute("data-product-id") || "0", 10);

      const product = PRODUCTS.find((p) => p.id === productId);

      if (product) {
        addToCart(product, 1);
        showNotification(`${product.nombre} agregado al carrito`);
      }
    });
  });
}

/**
 * Limpia todos los filtros
 */
function clearFilters(): void {
  currentSearchTerm = "";
  currentCategoryFilters = [];

  // Limpiar input de búsqueda
  const searchInput = document.getElementById("search-input") as HTMLInputElement;
  if (searchInput) {
    searchInput.value = "";
  }

  // Desmarcar todos los checkboxes
  const checkboxes = document.querySelectorAll(
    ".category-checkbox input[type='checkbox']"
  );
  checkboxes.forEach((checkbox) => {
    (checkbox as HTMLInputElement).checked = false;
  });

  filterAndRenderProducts();
}

/**
 * Muestra una notificación al usuario
 */
function showNotification(message: string): void {
  alert(message);
}

/**
 * Inicializa la página
 */
function initialize(): void {
  renderCategories();
  filterAndRenderProducts();

  // Agregar event listener al input de búsqueda
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", handleSearch);
  }

  // Agregar event listener al botón de limpiar filtros
  const clearButton = document.getElementById("clear-filters-btn");
  if (clearButton) {
    clearButton.addEventListener("click", clearFilters);
  }
}

// Ejecutar cuando el DOM esté cargado
document.addEventListener("DOMContentLoaded", () => {
  initialize();
});