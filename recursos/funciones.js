window.addEventListener('load', iniciar);

function iniciar() {
    iniciarMenu();
    iniciarFormulario();
    iniciarCatalogo();
    iniciarDetalle();
    iniciarCategorias();
    iniciarCarrito();
    iniciarUV();
}


/*/ menu hamburguesa /*/
function iniciarMenu() {
    let btnMenu = document.getElementById('btn-menu');
    let menu = document.querySelector('.nav');

    if (!btnMenu || !menu) {
        return;
    }

    // callbak: user click button
    btnMenu.addEventListener('click', function () {
        toggleMenu(btnMenu, menu)
    });

}

function toggleMenu(btnMenu, menu) {
    let abierto = menu.classList.toggle('activo');
    btnMenu.setAttribute('aria-expanded', abierto);
    btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    btnMenu.textContent = abierto ? '✖' : '☰';
};

/*/ validar formulario /*/

function iniciarFormulario() {
    let form = document.querySelector('.form-contacto');
    if (!form) {
        return;
    }

    let campos = form.querySelectorAll('input');

    for (let i = 0; i < campos.length; i++) {
        campos[i].addEventListener('input', validarCampo);
    }
    
    form.addEventListener('submit', enviarFormulario);
}

// F auxiliar para validar un campo individual 
function aplicarValidacion(campo) {
    campo.classList.remove('campo-error', 'campo-ok');

    if (!campo.checkValidity()) {
        campo.classList.add('campo-error');
        return false;
    } else {
        campo.classList.add('campo-ok');
        return true;
    }
}

function validarCampo(event) {
    aplicarValidacion(event.target);
}

function enviarFormulario(event) {
    event.preventDefault();

    let form = event.target;
    let campos = form.querySelectorAll('input');
    let mensaje = form.querySelector('.mensaje');
    let firstError = null;

    for (let i = 0; i < campos.length; i++) {
        let esValido = aplicarValidacion(campos[i]);
        
        if (!esValido && firstError === null) {
            firstError = campos[i];
        }
    }

    if (firstError !== null) {
        if (mensaje) {
            mensaje.textContent = 'Por favor, revise los campos en rojo.';
            mensaje.className = 'mensaje mensaje-error';
        }
        firstError.focus();
        return;
    }

    if (mensaje) {
        mensaje.textContent = 'Formulario enviado correctamente.';
        mensaje.className = 'mensaje mensaje-ok';
    }
    
    form.reset();

    for (let j = 0; j < campos.length; j++) {
        campos[j].classList.remove('campo-error', 'campo-ok');
    }
}

/*/ catalogo productos /*/
let productos = [
    { nombre: 'ABIB | Mascarilla facial hidratante Collagen Sedum Jelly', descripcion: 'Descripcion', precio: 12500, imagen: 'img/abibMask.png' },
    { nombre: 'ABIB | Mascarilla reafirmante con colageno y leche', descripcion: 'Descripcion', precio: 7500, imagen: 'img/abibMaskDos.png' },
    { nombre: 'ABIB | Pads contorno de ojos PDRN Retinal Glow Jelly', descripcion: 'Descripcion', precio: 69900, imagen: 'img/abibContorno.png' },
    { nombre: 'ABIB | Crema revitalizante nutritiva con rosa de Jericho', descripcion: 'Descripcion.', precio: 69900, imagen: 'img/abibCremaJericho.png' },
    { nombre: 'ABIB | Pads contorno de ojos con collagen Jericho Rose Jelly', descripcion: 'Descripcion.', precio: 69900, imagen: 'img/abibContornoDos.png' },
    { nombre: 'ABIB | Tonico pads reafirmentes e hidratantes Jericho Rose', descripcion: 'Descripcion.', precio: 63000, imagen: 'img/abibPads.png' },
    { nombre: 'ABIB | Serum reafirmante de Jericho Rose', descripcion: 'Descripcion.', precio: 69900, imagen: 'img/abibSerum.png' },
    { nombre: 'ABIB | Protector solar facial, Heartleaf Mild', descripcion: 'Descripcion.', precio: 58000, imagen: 'img/abibSPF.png' },
    { nombre: 'ABIB | Heartleaf Crema calmante', descripcion: 'Descripcion.', precio: 69900, imagen: 'img/abibCremaCalmante.png' },
    { nombre: 'ABIB | Serum calmante con Centella asiatica Heartleaf', descripcion: 'Descripcion.', precio: 62000, imagen: 'img/abibSerumCalmanteUno.png' },
    { nombre: 'ABIB | Tonico calmante Heartleaf Touch 80 pads', descripcion: 'Descripcion.', precio: 63000, imagen: 'img/abibTonico.png' },
    { nombre: 'ABIB | Espuma limpiadora Acne Heartleaf', descripcion: 'Descripcion.', precio: 46000, imagen: 'img/abibEspuma.png' },
    { nombre: 'ABIB | Aceite limpiador Heartleaf', descripcion: 'Descripcion.', precio: 69900, imagen: 'img/abibAceite.png' },

    { nombre: 'NUMBUZIN | NO.5+ Mascarilla Calmante Pantotheric B5 Hyaluronic', descripcion: 'Descripcion.', precio: 7500, imagen: 'img/nunbuzinMask.png' },
    { nombre: 'NUNBUZIN | NO.5+ Mascarilla Iluminadora Vitamina Glutathione', descripcion: 'Descripcion.', precio: 7500, imagen: 'img/nunbuzinMaskDos.png' },
    { nombre: 'NUNBUZIN | NO.5+ Crema Iluminadora Vitamina Glutathione', descripcion: 'Descripcion.', precio: 75000, imagen: 'img/nunbuzinCrema.png' },
    { nombre: 'NUNBUZIN | NO.5+ Serum Iluminador Vitamina Glutathione', descripcion: 'Descripcion.', precio: 72000, imagen: 'img/nunbuzinSerum.png' },
    { nombre: 'NUNBUZIN | NO.5+ Tonico Pads Iluminador Vitamina Glutathione', descripcion: 'Descripcion.', precio: 72000, imagen: 'img/nunbuzinPads.png' },

    { nombre: 'PURITO | TXA 6 Niacinamide 10 RETINAL Serum', descripcion: 'Descripcion.', precio: 69900, imagen: 'img/puritoSerum.png' },
    { nombre: 'PURITO | Serum anti-imperfecciones Azelaic Acid 10 Kojic', descripcion: 'Descripcion.', precio: 69900, imagen: 'img/puritoSerumDos.png' },

    { nombre: 'ARENCIA | Limpiador Descongestivo Fresh Green Rice Mochi', descripcion: 'Descripcion.', precio: 56900, imagen: 'img/arenciaVerde.png' },
    { nombre: 'ARENCIA | Limpiador Equilibrante Fresh Rosehip Rice Mochi', descripcion: 'Descripcion.', precio: 569000, imagen: 'img/arenciaRosa.png' },
    { nombre: 'ARENCIA | Limpiador Clarificante Blue Hyssop + Rice Mochi', descripcion: 'Descripcion.', precio: 56900, imagen: 'img/arenciaAzul.png' },
    { nombre: 'ARENCIA | Serum Concentrado Vitamina C Shot', descripcion: 'Descripcion.', precio: 57900, imagen: 'img/arenciaSerumVitaminaC.png' },
    { nombre: 'ARENCIA | Serum nocturno con Retinal Shot', descripcion: 'Descripcion.', precio: 57900, imagen: 'img/arenciaSerumNocturno.png' },


];

function iniciarCatalogo() {
    let contenedor = document.getElementById('lista-productos');
    let buscador = document.getElementById('buscador');

    if (!contenedor || !buscador) {
        return;
    }

    mostrarProductos(productos);
 
    buscador.addEventListener('input', filtrarProductos);
 
    contenedor.addEventListener('click', evitarSalto);
}
 
function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
 
function filtrarProductos(evento) {
    let busqueda = normalizar(evento.target.value.trim());
    let coincidencias = [];
    for (let i = 0; i < productos.length; i++) {
        let texto = normalizar(productos[i].nombre + ' ' + productos[i].descripcion);
 
        if (texto.indexOf(busqueda) !== -1) {
            coincidencias.push(productos[i]);
        }
    }
 
    mostrarProductos(coincidencias);
}

function mostrarProductos(lista) {
    let contenedor = document.getElementById('lista-productos');
    let estado = document.getElementById('resultado-busqueda');
    let html = '';
 
    for (let i = 0; i < lista.length; i++) {
        html += crearTarjeta(lista[i]);
    }
 
    contenedor.innerHTML = html;
 
    if (lista.length === 0) {
        estado.textContent = 'No encontramos productos que coincidan con tu búsqueda.';
    } else {
        estado.textContent = 'Mostrando ' + lista.length + ' de ' + productos.length + ' productos.';
    }
}

function crearTarjeta(producto) {
    let enlace = './detalle.html?id=' + productos.indexOf(producto);

    return '' +
        '<article class="servicios-card">' +
            '<div class="foto-equipo ' + producto.fondo + '">' +
                '<a href="' + enlace + '">' +
                    '<img src="' + producto.imagen + '" alt="' + producto.nombre + '">' +
                '</a>' +
            '</div>' +
            '<div class="card-contenido">' +
                '<h3>' + producto.nombre + '</h3>' +
                '<p><a class="ver-mas" href="' + enlace + '">Ver más</a></p>' +
                '<div class="precio-carrito">' +
                    '<span class="precio">$' + producto.precio.toLocaleString('es-AR') + '</span>' +
                    '<button type="button" class="btn-reserva" data-producto="' + encodeURIComponent(producto.nombre) + '">Agregar</button>' +
                '</div>' +
            '</div>' +
        '</article>';
}
 
function evitarSalto(evento) {
    if (evento.target.classList.contains('btn-reserva')) {
        evento.preventDefault();
    }
}

/* ===== DETALLE DE PRODUCTO ===== */

function iniciarDetalle() {
    let detalle = document.getElementById('detalle-producto');

    if (!detalle) {
        return;
    }

    // el id viene en la URL: detalle.html?id=3 (posicion del producto en el array)
    let id = parseInt(new URLSearchParams(window.location.search).get('id'), 10);
    let producto = productos[id];

    if (!producto) {
        detalle.innerHTML = '<p>No encontramos ese producto. Volvé a la tienda para elegir otro.</p>';
        return;
    }

    document.title = producto.nombre + ' - Bindi wellness beauty';

    let imagen = document.getElementById('detalle-imagen');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    document.getElementById('detalle-nombre').textContent = producto.nombre;
    document.getElementById('detalle-descripcion').textContent = producto.descripcion;
    document.getElementById('detalle-precio').textContent = '$' + producto.precio.toLocaleString('es-AR');

    // el boton usa el mismo data-producto que las tarjetas
    document.getElementById('detalle-agregar')
        .setAttribute('data-producto', encodeURIComponent(producto.nombre));
}

/* ===== CARRITO  ===== */

let carrito = [];

function iniciarCarrito() {
    // Recuperar carrito guardado
    try {
        carrito = JSON.parse(localStorage.getItem('carritoBindi')) || [];
    } catch (error) {
        carrito = [];
    }

    const btnCarrito = document.getElementById('btn-carrito');
    const cerrar = document.getElementById('cerrar-carrito');
    const overlay = document.getElementById('carrito-overlay');
    const panel = document.getElementById('carrito-panel');

    if (!btnCarrito || !cerrar || !overlay || !panel) return;

    btnCarrito.addEventListener('click', abrirCarrito);
    // Mostrar formulario de compra
    const btnFinalizar = document.getElementById('finalizar-compra');
    const formulario = document.getElementById('formulario-checkout');

    btnFinalizar.addEventListener('click', function() {
        if (carrito.length === 0) {
            alert('Tu carrito está vacío.');
            return;
        }

        formulario.classList.toggle('visible');

        btnFinalizar.textContent = formulario.classList.contains('visible')
            ? 'Volver al carrito'
            : 'Finalizar pedido';
    });

    // Enviar pedido por WhatsApp
    document.getElementById('enviar-pedido')
    .addEventListener('click', enviarPedidoWhatsApp);

    cerrar.addEventListener('click', cerrarCarrito);
    overlay.addEventListener('click', cerrarCarrito);

    // Agregar productos (productos.html y detalle.html)
    document.addEventListener('click', function(evento) {
        const boton = evento.target.closest('[data-producto]');

        if (!boton) return;

        const nombre = decodeURIComponent(
            boton.dataset.producto
        );

        agregarAlCarrito(nombre);
    });

    // Eliminar o modificar cantidades
    document.getElementById('carrito-items')
        .addEventListener('click', function(evento) {

            const boton = evento.target.closest('[data-accion]');

            if (!boton) return;

            const nombre = boton.dataset.nombre;
            const accion = boton.dataset.accion;

            if (accion === 'sumar') cambiarCantidad(nombre, 1);
            if (accion === 'restar') cambiarCantidad(nombre, -1);
            if (accion === 'eliminar') eliminarProducto(nombre);
        });

    mostrarCarrito();

    document.addEventListener('keydown', function(evento) {
        if (evento.key === 'Escape') cerrarCarrito();
    });
}

// Abrir panel
function abrirCarrito() {
    document.getElementById('carrito-panel')
        .classList.add('activo');

    document.getElementById('carrito-overlay')
        .classList.add('activo');

    document.body.style.overflow = 'hidden';
}

// Cerrar panel
function cerrarCarrito() {
    document.getElementById('carrito-panel')
        .classList.remove('activo');

    document.getElementById('carrito-overlay')
        .classList.remove('activo');

    document.body.style.overflow = '';
}

// Agregar producto
function agregarAlCarrito(nombre) {
    const producto = productos.find(p => p.nombre === nombre);

    if (!producto) return;

    const existente = carrito.find(p => p.nombre === nombre);

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: 1
        });
    }

    guardarCarrito();
    mostrarCarrito();
    abrirCarrito();
}

// Modificar cantidades
function cambiarCantidad(nombre, cambio) {
    const producto = carrito.find(p => p.nombre === nombre);

    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        eliminarProducto(nombre);
        return;
    }

    guardarCarrito();
    mostrarCarrito();
}

// Eliminar producto
function eliminarProducto(nombre) {
    carrito = carrito.filter(p => p.nombre !== nombre);

    guardarCarrito();
    mostrarCarrito();
}

// Guardar en navegador
function guardarCarrito() {
    localStorage.setItem('carritoBindi', JSON.stringify(carrito));
}

// Mostrar carrito
function mostrarCarrito() {
    const contenedor = document.getElementById('carrito-items');
    const contador = document.getElementById('contador-carrito');
    const totalElemento = document.getElementById('carrito-total');

    if (!contenedor || !contador || !totalElemento) return;

    const cantidadTotal = carrito.reduce(
        (total, p) => total + p.cantidad, 0
    );

    const precioTotal = carrito.reduce(
        (total, p) => total + p.precio * p.cantidad, 0
    );

    contador.textContent = cantidadTotal;

    totalElemento.textContent = precioTotal.toLocaleString(
        'es-AR',
        { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }
    );

    if (carrito.length === 0) {
        contenedor.innerHTML =
            '<p class="carrito-vacio">Tu carrito está vacío.</p>';
        return;
    }

    contenedor.innerHTML = carrito.map(p => `
        <article class="producto-carrito">
            <div>
                <h3>${p.nombre}</h3>
                <p>${p.precio.toLocaleString('es-AR', {
                    style: 'currency',
                    currency: 'ARS',
                    maximumFractionDigits: 0
                })}</p>

                <div class="controles-cantidad">
                    <button data-accion="restar"
                        data-nombre="${p.nombre}">−</button>

                    <span>${p.cantidad}</span>

                    <button data-accion="sumar"
                        data-nombre="${p.nombre}">+</button>
                </div>
            </div>

            <button data-accion="eliminar"
                data-nombre="${p.nombre}">
                Eliminar
            </button>
        </article>
    `).join('');
}

function enviarPedidoWhatsApp() {

    const nombre = document.getElementById('cliente-nombre').value.trim();
    const telefono = document.getElementById('cliente-telefono').value.trim();
    const localidad = document.getElementById('cliente-localidad').value.trim();
    const direccion = document.getElementById('cliente-direccion').value.trim();

    if (!nombre || !telefono || !localidad || !direccion) {
        alert('Por favor, completá todos tus datos.');
        return;
    }

    if (carrito.length === 0) {
        alert('Tu carrito está vacío.');
        return;
    }

    const total = carrito.reduce(
        (suma, producto) => suma + producto.precio * producto.cantidad,
        0
    );

    let mensaje = `¡Hola Bindi! Quiero realizar un pedido.

MIS DATOS

    Nombre: ${nombre}
    Teléfono: ${telefono}
    Localidad: ${localidad}
    Dirección/ Retiro en tienda: ${direccion}

MI PEDIDO
    `;
        carrito.forEach(producto => {
            mensaje += `
    ${producto.nombre}
    Cantidad: ${producto.cantidad}
    Subtotal: $${producto.precio * producto.cantidad}
    `;
        });

    mensaje += `
TOTAL: $${total}

Quisiera coordinar el método de pago y el envío.
¡Muchas gracias!`;

    const numeroWhatsApp = '5491124089228';

    const enlace = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    window.open(enlace, '_blank');
}

/*/ API pública - Indice UV del dia /*/
let url = 'https://api.open-meteo.com/v1/forecast?latitude=-34.457&longitude=-58.639&current=temperature_2m&daily=uv_index_max&timezone=America%2FArgentina%2FBuenos_Aires&forecast_days=1';

function iniciarUV() {
    let tarjeta = document.getElementById('uv-card');

    if (!tarjeta) {
        return;
    }

    obtenerUV();
}

/*/ async/await: el fetch es asincrono, la funcion "espera" la respuesta /*/
async function obtenerUV() {
    try {
        let respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error('Error HTTP ' + respuesta.status);
        }

        /*/ la respuesta llega como texto JSON; .json() la convierte en objeto/*/
        let datos = await respuesta.json();

        let uv = datos.daily.uv_index_max[0];
        let temperatura = datos.current.temperature_2m;

        if (typeof uv !== 'number') {
            throw new Error('La respuesta no trae el indice UV');
        }

        mostrarUV(uv, temperatura);
    } catch (error) {
        /*/ Sin internet, API caida o respuesta inesperada/*/
        mostrarErrorUV();
    }
}

function clasificarUV(uv) {
    if (uv < 3) {
        return { nivel: 'Bajo', clase: 'uv-bajo', consejo: 'No necesitás protección especial, pero cuidá la hidratación de tu piel.' };
    } else if (uv < 6) {
        return { nivel: 'Moderado', clase: 'uv-moderado', consejo: 'Usá protector solar si vas a estar al aire libre.' };
    } else if (uv < 8) {
        return { nivel: 'Alto', clase: 'uv-alto', consejo: 'Protector solar FPS 50 y evitá el sol del mediodía.' };
    } else if (uv < 11) {
        return { nivel: 'Muy alto', clase: 'uv-muy-alto', consejo: 'Protector solar FPS 50, reaplicalo cada 2 horas y buscá sombra.' };
    } else {
        return { nivel: 'Extremo', clase: 'uv-extremo', consejo: 'Evitá exponerte al sol. Si salís, usá protector FPS 50, gorro y anteojos.' };
    }
}

function mostrarUV(uv, temperatura) {
    let tarjeta = document.getElementById('uv-card');
    let estado = document.getElementById('uv-estado');
    let consejo = document.getElementById('uv-consejo');
    let resultado = clasificarUV(uv);

    let texto = 'Hoy en General Pacheco: índice UV máximo ' + uv.toFixed(1) + ' (' + resultado.nivel + ')';

    if (typeof temperatura === 'number') {
        texto += ' · ' + Math.round(temperatura) + '°C ahora';
    }

    /*/ textContent (y no innerHTML) porque son datos que vienen de afuera /*/
    estado.textContent = texto;
    consejo.textContent = resultado.consejo;
    tarjeta.className = 'uv-card ' + resultado.clase;
}

function mostrarErrorUV() {
    let estado = document.getElementById('uv-estado');
    let consejo = document.getElementById('uv-consejo');

    estado.textContent = 'No pudimos consultar el índice UV en este momento.';
    consejo.textContent = 'De todas formas, recordá usar protector solar todos los días.';
}


/*/ servicios: categorias desplegables /*/
function iniciarCategorias() {
    let botones = document.querySelectorAll('.categoria-titulo');

    for (let i = 0; i < botones.length; i++) {
        botones[i].addEventListener('click', toggleCategoria);
    }
}

function toggleCategoria(evento) {
    let boton = evento.currentTarget;
    // el boton esta dentro del h3; la grilla de servicios es el elemento que sigue al h3
    let contenido = boton.parentElement.nextElementSibling;
    let abierta = contenido.classList.toggle('activo');

    boton.setAttribute('aria-expanded', abierta);
    boton.querySelector('.categoria-icono').textContent = abierta ? '−' : '+';
}