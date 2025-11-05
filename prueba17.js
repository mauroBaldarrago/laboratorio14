class Notificacion {
    constructor(destinatario) {
        this.destinatario = destinatario;
    }

    enviar() {
        console.log("Enviando...");
    }
}

class Email extends Notificacion {
    enviar() {
        console.log(`Enviando EMAIL a ${this.destinatario}...`);
    }
}

class SMS extends Notificacion {
    enviar() {
        console.log(`nviando SMS al número ${this.destinatario}...`);
    }
}

class Push extends Notificacion {
    enviar() {
        console.log(`Enviando NOTIFICACIÓN PUSH al usuario ${this.destinatario}...`);
    }
}

function procesarNotificaciones(lista) {
    lista.forEach(notificacion => {
        notificacion.enviar();
    });
}


const notificaciones = [
    new Email("ana@gmail.com"),
    new SMS("+51987654321"),
    new Push("Usuario_123"),
    new Email("carlos@hotmail.com"),
    new SMS("+51912345678")
];

procesarNotificaciones(notificaciones);
