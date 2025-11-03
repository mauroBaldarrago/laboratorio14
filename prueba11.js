class Figura {
    constructor(nombre) {
        this.nombre = nombre;
    }

    area() {
        console.log("Método area() no implementado en la superclase.");
    }

    perimetro() {
        console.log("Método perimetro() no implementado en la superclase.");
    }
}

class Cuadrado extends Figura {
        constructor(lado) {
        super("Cuadrado");
        this.lado = lado;
    }

    area() {
        return this.lado * this.lado;
    }

    perimetro() {
        return 4 * this.lado;
    }
}

class Triangulo extends Figura {
    constructor(lado1, lado2, lado3) {
        super("Triángulo");
        this.lado1 = lado1;
        this.lado2 = lado2;
        this.lado3 = lado3;
    }

    area() {
        let s = (this.lado1 + this.lado2 + this.lado3) / 2;
        return Math.sqrt(s * (s - this.lado1) * (s - this.lado2) * (s - this.lado3));
    }

    perimetro() {
        return this.lado1 + this.lado2 + this.lado3;
    }
}

const cuadrado1 = new Cuadrado(5);
console.log(cuadrado1.nombre, "Área:", cuadrado1.area(), "Perímetro:", cuadrado1.perimetro());

const triangulo1 = new Triangulo(3, 4, 5);
console.log(triangulo1.nombre, "Área:", triangulo1.area(), "Perímetro:", triangulo1.perimetro());
