# Food Store - Carrito de Compras con Búsqueda y Filtrado

## Enlace Video

https://youtu.be/5a3WNk1Beig

## 📋 Descripción

**Food Store** es una aplicación web de e-commerce básico que permite a los usuarios:
- Explorar un catálogo de productos de comida y bebidas
- Buscar productos por nombre en tiempo real
- Filtrar productos por categoría
- Agregar productos a un carrito de compras
- Visualizar y gestionar el carrito con cálculo automático de totales

La aplicación utiliza **localStorage** para persistir los datos del carrito, lo que permite que los items se mantengan incluso si el usuario recarga la página o cierra el navegador.

---

## 🎯 Características Principales

### 1. **Catálogo de Productos**
- Grid de productos con información detallada
- Visualización de: nombre, descripción, precio, stock y disponibilidad
- 20 productos en 6 categorías diferentes

### 2. **Búsqueda en Tiempo Real**
- Input de búsqueda que filtra productos por nombre
- Búsqueda case-insensitive (sin importar mayúsculas/minúsculas)
- Resultados actualizados instantáneamente mientras escribes

### 3. **Filtrado por Categoría**
- Menú lateral con checkboxes para cada categoría
- Múltiples categorías pueden seleccionarse simultáneamente
- Los filtros se aplican junto con la búsqueda

### 4. **Carrito de Compras**
- Agregar productos desde el catálogo
- Visualizar todos los items del carrito
- Modificar cantidad de cada producto
- Eliminar productos individuales
- Vaciar el carrito completamente

### 5. **Cálculo de Totales**
- Subtotal automático
- Impuestos calculados (10%)
- Total final

### 6. **Persistencia de Datos**
- Todos los datos se guardan en `localStorage`
- El carrito persiste incluso después de cerrar el navegador

---

## 🔧 Tecnologías Utilizadas

- **HTML5** - Estructura
- **TypeScript** - Lógica y tipado
- **CSS3** - Estilos (pendiente de implementar completamente)
- **Vite** - Bundler y servidor de desarrollo
- **localStorage API** - Persistencia de datos

---

## 🔒 Consideraciones de Seguridad

- ⚠️ IMPORTANTE: Este proyecto es educativo. No debe usarse en producción sin:

- Validación de datos en backend
- Autenticación y autorización
- Encriptación de datos sensibles
- Protección contra manipulación de localStorage

---

## 📝 Notas de Desarrollo

- Todos los datos de productos se encuentran en src/data/data.ts
- Las funciones de utilidad del carrito están centralizadas en src/- utils/cartUtil.ts
- Se utiliza TypeScript estricto para mayor seguridad de tipos

---

## 🚀 Instalación y Uso

Se recomienda usar `pnpm` como gestor de paquetes para mayor eficiencia en el manejo de dependencias.

### 1. Instalar pnpm

Si no tienes `pnpm` instalado, puedes hacerlo fácilmente a través de `npm` (que viene con Node.js) ejecutando el siguiente comando en tu terminal:

```bash
npm install -g pnpm
```

### 2. Instalar Dependencias del Proyecto

Una vez en la carpeta raíz del proyecto, instala las dependencias necesarias con `pnpm`:

```bash
pnpm install
```

### 3. Ejecutar el Proyecto

Para iniciar el servidor de desarrollo de Vite, ejecuta:

```bash
pnpm dev
```

La aplicación estará disponible en la URL que aparezca en la terminal (generalmente `http://localhost:5173`).
