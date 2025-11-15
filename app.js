document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener los elementos principales del DOM
    const productosContenedor = document.getElementById('productos-contenedor');
    const botonCarrito = document.getElementById('boton-carrito');
    const carritoModal = document.getElementById('carrito-modal');
    const cerrarModal = document.querySelector('.cerrar-modal');
    const itemsCarritoDiv = document.getElementById('items-carrito');
    const totalCarritoSpan = document.getElementById('total-carrito');
    const contadorCarritoSpan = document.getElementById('contador-carrito');

    // 2. Inicializar el array del carrito
    let carrito = [];

    // 3. Función para agregar un producto al carrito
    const agregarProductoAlCarrito = (e) => {
        if (e.target.classList.contains('agregar-carrito-btn')) {
            const productoDiv = e.target.closest('.producto');
            const id = productoDiv.dataset.id;
            const nombre = productoDiv.dataset.nombre;
            const precio = parseFloat(productoDiv.dataset.precio);
            
            // Crear el objeto del producto
            const nuevoProducto = { id, nombre, precio, cantidad: 1 };

            // Opcional: Revisar si el producto ya está en el carrito para solo aumentar la cantidad
            const existe = carrito.find(item => item.id === id);
            if (existe) {
                existe.cantidad++;
            } else {
                carrito.push(nuevoProducto);
            }
            
            actualizarCarrito();
        }
    };

    // 4. Función para actualizar la interfaz del carrito (modal, total, contador)
    const actualizarCarrito = () => {
        // Limpiar la lista de items actual
        itemsCarritoDiv.innerHTML = '';
        let total = 0;
        let cantidadTotal = 0;

        if (carrito.length === 0) {
            itemsCarritoDiv.innerHTML = '<p>Tu carrito está vacío.</p>';
        } else {
            carrito.forEach(item => {
                const subtotal = item.precio * item.cantidad;
                total += subtotal;
                cantidadTotal += item.cantidad;

                const itemHTML = `
                    <div class="item-carrito">
                        <span>${item.nombre} (x${item.cantidad})</span>
                        <span>$${subtotal.toFixed(2)}</span>
                    </div>
                `;
                itemsCarritoDiv.innerHTML += itemHTML;
            });
        }

        // Actualizar los valores en la interfaz
        totalCarritoSpan.textContent = total.toFixed(2);
        contadorCarritoSpan.textContent = cantidadTotal;
    };

    // 5. Event Listeners (manejadores de eventos)

    // Escuchar el click en los botones "Agregar al Carrito"
    productosContenedor.addEventListener('click', agregarProductoAlCarrito);

    // Abrir el modal del carrito
    botonCarrito.onclick = () => {
        carritoModal.style.display = 'block';
    };

    // Cerrar el modal con el botón X
    cerrarModal.onclick = () => {
        carritoModal.style.display = 'none';
    };

    // Cerrar el modal al hacer click fuera de él
    window.onclick = (e) => {
        if (e.target === carritoModal) {
            carritoModal.style.display = 'none';
        }
    };
});