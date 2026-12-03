// ===================================================
// LAURA BEAUTY STUDIO - LÓGICA DE INTERACCIÓN CÓDIGO JS
// ===================================================

document.addEventListener('DOMContentLoaded', () => {
    // ESTADO INTERNO DEL CARRITO
    let carrito = [];

    // ELEMENTOS DEL DOM
    const btnCarrito = document.getElementById('btn-carrito');
    const cartModal = document.getElementById('cart-modal');
    const cartClose = document.getElementById('cart-close');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const btnCheckout = document.getElementById('btn-checkout');
    const inputBusqueda = document.getElementById('input-busqueda');
    const btnsAgregar = document.querySelectorAll('.btn-agregar');

    // CONTROL DE DESPLIEGUE DEL MODAL
    btnCarrito.addEventListener('click', () => cartModal.classList.add('activo'));
    cartClose.addEventListener('click', () => cartModal.classList.remove('activo'));
    cartOverlay.addEventListener('click', () => cartModal.classList.remove('activo'));

    // BUCLE DE BOTONES AGREGAR AL CARRITO
    btnsAgregar.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.card');
            const nombre = card.dataset.nombre || card.querySelector('.card__titulo').innerText;
            const precio = parseInt(card.dataset.precio || 20000, 10);

            agregarAlCarrito(nombre, precio);
            mostrarToast(`¡${nombre} añadido al carrito! ✨`);
        });
    });

    function agregarAlCarrito(nombre, precio) {
        const itemExistente = carrito.find(item => item.nombre === nombre);
        if (itemExistente) {
            itemExistente.cantidad++;
        } else {
            carrito.push({ nombre, precio, cantidad: 1 });
        }
        actualizarInterfazCarrito();
    }

    function actualizarInterfazCarrito() {
        // ACTUALIZAR INSIGNIA CONTADORA
        const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        cartCount.innerText = totalItems;

        // RENDERIZAR LISTADO
        if (carrito.length === 0) {
            cartItemsContainer.innerHTML = '<p class="cart-vacio">Tu carrito está vacío actualmente 💔</p>';
            cartTotal.innerText = '$0 COP';
            return;
        }

        cartItemsContainer.innerHTML = '';
        let acumuladoTotal = 0;

        carrito.forEach((item, index) => {
            acumuladoTotal += item.precio * item.cantidad;
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('cart-item');
            itemDiv.innerHTML = `
                <div>
                    <div class="cart-item__nombre">${item.nombre} x${item.cantidad}</div>
                    <div class="cart-item__precio">$${(item.precio * item.cantidad).toLocaleString('es-CO')} COP</div>
                </div>
                <button class="cart-item__eliminar" data-index="${index}">🗑️</button>
            `;
            cartItemsContainer.appendChild(itemDiv);
        });

        cartTotal.innerText = `$${acumuladoTotal.toLocaleString('es-CO')} COP`;

        // MANEJAR BOTONES DE ELIMINAR
        document.querySelectorAll('.cart-item__eliminar').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.dataset.index;
                carrito.splice(idx, 1);
                actualizarInterfazCarrito();
            });
        });
    }

    // SIMULACIÓN DE FINALIZAR COMPRA
    btnCheckout.addEventListener('click', () => {
        if (carrito.length === 0) {
            alert('Tu carrito está vacío.');
            return;
        }
        alert('¡Gracias por tu compra en Laura Beauty Studio! ✨ Tu pedido ha sido registrado.');
        carrito = [];
        actualizarInterfazCarrito();
        cartModal.classList.remove('activo');
    });

    // BUSCADOR EN TIEMPO REAL POR TÍTULO DE PRODUCTO
    if (inputBusqueda) {
        inputBusqueda.addEventListener('input', (e) => {
            const termino = e.target.value.toLowerCase();
            document.querySelectorAll('.grid-cards .card').forEach(card => {
                const titulo = card.querySelector('.card__titulo').innerText.toLowerCase();
                card.style.display = titulo.includes(termino) ? 'flex' : 'none';
            });
        });
    }

    // MENSAJE DE NOTIFICACIÓN EMERGENTE
    function mostrarToast(mensaje) {
        const toast = document.createElement('div');
        toast.innerText = mensaje;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background-color: #5c1d30;
            color: #ffffff;
            padding: 12px 20px;
            border-radius: 20px;
            font-size: 0.85rem;
            box-shadow: 0 4px 10px rgba(0,0,0,0.2);
            z-index: 2000;
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 2500);
    }
});
