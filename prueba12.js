class Usuario {
    constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
    }

    mostrarInfo() {
        console.log(`Nombre: ${this.nombre}, Email: ${this.email}`);
    }
}

class Cliente extends Usuario {
    constructor(nombre, email, nivelFidelidad) {
        super(nombre, email);
        this.nivelFidelidad = nivelFidelidad;
    }

    mostrarInfo() {
        console.log(`Cliente: ${this.nombre}, Email: ${this.email}, Nivel de fidelidad: ${this.nivelFidelidad}`);
    }
}

class Administrador extends Usuario {
    constructor(nombre, email, permisos) {
        super(nombre, email);
        this.permisos = permisos;
    }

    mostrarInfo() {
        console.log(`Administrador: ${this.nombre}, Email: ${this.email}, Permisos: ${this.permisos.join(", ")}`);
    }
}

const cliente1 = new Cliente("Ana", "ana@example.com", 4);
const admin1 = new Administrador("Carlos", "carlos@example.com", ["crear", "editar", "eliminar"]);

cliente1.mostrarInfo();
admin1.mostrarInfo();
