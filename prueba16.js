class Producto {
    constructor(nombre, precio, cantidad = 1) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    getSubtotal() {
        return this.precio * this.cantidad;
    }
}

class Carrito {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
        this.productos.push(producto);
        console.log(`Producto agregado: ${producto.nombre}`);
    }

    calcularTotal() {
        return this.productos.reduce((total, prod) => total + prod.getSubtotal(), 0);
    }

    mostrarResumen() {
        console.log("Contenido del carrito:");
        this.productos.forEach(prod => {
            console.log(`${prod.nombre} x${prod.cantidad} = $${prod.getSubtotal()}`);
        });
        console.log(`\n`);
        console.log(`TOTAL A PAGAR: $${this.calcularTotal()}`);
    }
}

const carrito = new Carrito();

const p1 = new Producto("Mouse gamer", 80, 1);
const p2 = new Producto("Teclado mecánico", 150, 1);
const p3 = new Producto("USB", 25, 2);

carrito.agregarProducto(p1);
carrito.agregarProducto(p2);
carrito.agregarProducto(p3);

carrito.mostrarResumen();
