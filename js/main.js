const carritoBoton = document.getElementById('cart-btn')
const carritoFisico = document.getElementById('cart')
const cerrarCarrito = document.getElementById('cerrar-cart')
const contCards = document.getElementById('cont-cards')
const carritoInterno = document.getElementById('carrito-interno')
const total = document.getElementById('total')
const finalizarCompra = document.getElementById('finalizar-compra')

let carrito = []

carritoBoton.addEventListener('click', () => {
	carritoFisico.classList.toggle('show')
})

cerrarCarrito.addEventListener('click', () => {
	carritoFisico.classList.toggle('show')
})

const productos = [
	{
		id: 1,
		nombre: 'Auto con bloques',
		descripcion: 'Ideal para desarrollar coordinación y motricidad.',
		precio: 28000,
		imagen:
			'https://lerech.github.io/Nuevo/Imagenes-RJC/imgs/Autito%204.jpg',
	},
	{
		id: 2,
		nombre: 'Laberinto de colores con canica',
		descripcion:
			'Ideal para dinámicas en grupo y terapias.',
		precio: 58000,
		imagen:
			'https://lerech.github.io/Nuevo/Imagenes-RJC/imgs/Laberinto2.jpg',
	},
	{
		id: 3,
		nombre: 'Jenga Gigante 32 CM',
		descripcion: 'Tamaño práctico y divertido para llevar.',
		precio: 30000,
		imagen:
			'https://lerech.github.io/Nuevo/Imagenes-RJC/imgs/Jenga-32.jpg',
	},
	{
		id: 4,
		nombre: 'Dominó Gigante',
		descripcion: ' Piezas grandes, resistentes y seguras.',
		precio: 50000,
		imagen:
			'https://lerech.github.io/Nuevo/Imagenes-RJC/imgs/Domino4.jpg',
	},
	{
		id: 5,
		nombre: 'Tatetí Gigante',
		descripcion:
			'Versión de gran tamaño y colorida.',
		precio: 36000,
		imagen:
			'https://lerech.github.io/Nuevo/Imagenes-RJC/imgs/ta-te-ti.jpg',
	},
	{
		id: 6,
		nombre: 'Jenga Gigante 56 CM',
		descripcion: 'Medida: hasta 56 cm de altura.',
		precio: 75000,
		imagen:
			'https://lerech.github.io/Nuevo/Imagenes-RJC/imgs/Jenga-56.jpg',
	},
]

const calculadoraTotal = () => {
	let total = carrito.reduce((acc, el) => {
		return (acc += el.precio)
	}, 0)

	return total
}

const agregadoraACarrito = () => {
	carritoInterno.innerHTML = ''
	carrito.forEach((producto) => {
		carritoInterno.innerHTML += `
			<div>
				<h1>${producto.nombre}</h1>
				<p>${producto.descripcion}</p>
			</div>
		`;
	});
}

let calculoTotal = calculadoraTotal()

total.innerHTML = `<p class="total">Total: ${calculoTotal}</p>`

const agregadoraDeEventoDeBoton = () => {
	const botones = document.querySelectorAll('.boton-agregar')
	const arrayBoton = Array.from(botones)

	arrayBoton.forEach((boton) => {
		boton.addEventListener('click', (event) => {
			let id = event.target.parentNode.id

			let producto = productos.find((el) => el.id == id)

			carrito.push({ ...producto })
			agregadoraACarrito()
            actualizarTotal()
		})
	})
}
const actualizarTotal = () => {
    let calculoTotal = calculadoraTotal()
    total.innerHTML = `<p class="total">Total: $${calculoTotal}</p>`
}

const renderizadoraDeCards = () => {
	productos.forEach((producto) => {
		contCards.innerHTML += `<section class="product-card" id=${producto.id}>
				<img
					src=${producto.imagen}
					alt=${producto.nombre}
				/>
				<h2>${producto.nombre}</h2>
				<p>${producto.descripcion}</p>
				<span class="price">$${producto.precio}</span>
				<button class='boton-agregar'>Agregar al carrito</button>
			</section>`
	})
	agregadoraDeEventoDeBoton()
}

finalizarCompra.addEventListener('click', () => {
    carrito = []
    agregadoraACarrito()
    actualizarTotal()
})

document.addEventListener('DOMContentLoaded', () => {
	renderizadoraDeCards()
    actualizarTotal()

})