class Empleado {
    constructor(nombre, suelddoBase) {
        this.nombre = nombre;
        this.sueldoBase = suelddoBase;
    }

    calcularSueldo() {
        return this.sueldoBase;
    }

}

class Programador extends Empleado {
    constructor(nombre, suelddoBase, lenguaje) {
        super(nombre, suelddoBase);
        this.lenguaje = lenguaje;
    }

    calcularSueldo() {
        return super.calcularSueldo() * 1.10;
    }

}

class ProgramadorSenior extends Programador {
    constructor(nombre, sueldoBase, lenguaje) {
        super(nombre, sueldoBase, lenguaje);
    }

    calcularSueldo() {
        return super.calcularSueldo() * 1.25;
    }
}

const emp1 = new Empleado("Carlos", 2000);
const prog1 = new Programador("Ana", 5000, "JavaScript");
const senior1 = new ProgramadorSenior("Luis", 4000, "Python");

console.log(`${emp1.nombre} gana: $${emp1.calcularSueldo()}`); 
console.log(`${prog1.nombre} gana: $${prog1.calcularSueldo()}`); 
console.log(`${senior1.nombre} gana: $${senior1.calcularSueldo()}`); 
