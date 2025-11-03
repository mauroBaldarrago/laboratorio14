class Producto {
    #nombre;
    #precio;
    #stock;

    constructor(nombre, precio, stock) {
        this.#nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    get nombre() {
        return this.#nombre;
    }

    set nombre(nuevoNombre) {
        this.#nombre = nuevoNombre;
    }

    get precio() {
        return `$${this.#precio.toFixed(2)}`;
    }

    set precio(valor) {
        let numero = Number(valor);
        if (!isNaN(numero) && numero > 0) {
            this.#precio = numero;
        } else {
            console.log("Error: el precio debe ser un número mayor que 0.");
        }
    }

    get stock() {
        return this.#stock;
    }

    set stock(nuevoStock) {
        if (nuevoStock >= 0) {
            this.#stock = nuevoStock;
        } else {
            console.log("Error: el stock no puede ser negativo.");
        }
    }

    vender(cantidad) {
        if (cantidad <= 0) {
            console.log("La cantidad a vender debe ser mayor que 0.");
        } else if (cantidad > this.#stock) {
            console.log(`No hay suficiente stock. Stock disponible: ${this.#stock}`);
        } else {
            this.#stock -= cantidad;
            console.log(`Venta realizada: ${cantidad} unidades vendidas. Stock restante: ${this.#stock}`);
        }
    }
}

const producto1 = new Producto("Laptop", "3500.5", 10);

console.log("Producto:", producto1.nombre);
console.log("Precio:", producto1.precio);
console.log("Stock:", producto1.stock);

producto1.precio = 4200;
console.log("Nuevo precio:", producto1.precio);

producto1.precio = "abc";
