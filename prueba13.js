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
    constructor(nombre, email, puntos) {
        super(nombre, email);
        this.puntos = puntos;
    }

    mostrarInfo() {
        return `Cliente: ${this.nombre} - Email: ${this.email} - Puntos: ${this.puntos}`;
    }
}

class Administrador extends Usuario {
    constructor(nombre, email, nivel) {
        super(nombre, email);
        this.nivel = nivel;
    }

    mostrarInfo() {
        return `Administrador: ${this.nombre} - Email: ${this.email} - Nivel: ${this.nivel}`;
    }
}

const usuarios = [
    new Cliente("Mauro", "mauro@gmail.com", 120),
    new Administrador("Ana", "ana@admin.com", "SuperAdmin"),
    new Cliente("Lucía", "lucia@hotmail.com", 80),
]

usuarios.forEach( usuario => {
    console.log(usuario.mostrarInfo());
});
