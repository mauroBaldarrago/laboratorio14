class Cuenta {
    #saldo;

    constructor(titular, saldoInicial = 0) {
        this.titular = titular;
        this.#saldo = saldoInicial;
    }

    getSaldo() {
        return this.#saldo;
    }

    depositar(monto) {
        if (monto > 0) {
            this.#saldo += monto;
            console.log(`${this.titular} depositó $${monto}. Nuevo saldo: $${this.#saldo}`);
        } else {
            console.log("Monto inválido");
        }
    }

    retirar(monto) {
        if (monto > 0 && monto <= this.#saldo) {
            this.#saldo -= monto;
            console.log(`${this.titular} retiró $${monto}. Nuevo saldo: $${this.#saldo}`);
        } else {
            console.log("Fondos insuficientes o monto inválido");
        }
    }

     transferir(monto, otraCuenta) {
        if (monto > 0 && monto <= this.#saldo) {
            this.retirar(monto);
            otraCuenta.depositar(monto);
            console.log(`Transferencia de $${monto} realizada a ${otraCuenta.titular}.`);
        } else {
            console.log(`Transferencia no válida. Saldo insuficiente en ${this.titular}.`);
        }
    }
}

class CuentaAhorro extends Cuenta {
    retirar(monto) {
        if (monto <= this.getSaldo()) {
            super.retirar(monto);
        } else {
            console.log(`${this.titular}: No puedes retirar más de tu saldo en una Cuenta de Ahorro.`);
        }
    }
}

class CuentaCorriente extends Cuenta {
    constructor(titular, saldoInicial = 0, limiteSobregiro = -500) {
        super(titular, saldoInicial);
        this.limiteSobregiro = limiteSobregiro;
    }

    retirar(monto) {
        const posibleSaldo = this.getSaldo() - monto;
        if (monto > 0 && posibleSaldo >= this.limiteSobregiro) {
            super.retirar(monto);
        } else {
            console.log(`${this.titular}: No puedes exceder el límite de sobregiro (${this.limiteSobregiro}).`);
        }
    }
}

const ahorro = new CuentaAhorro("Mauro", 300);
const corriente = new CuentaCorriente("Ana", 200, -500);

ahorro.retirar(500);
ahorro.depositar(200);
ahorro.retirar(400);

corriente.retirar(600);
corriente.retirar(200);

ahorro.transferir(50, corriente);
console.log("Saldo final ahorro:", ahorro.getSaldo());
console.log("Saldo final corriente:", corriente.getSaldo());