"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Veiculos;
(function (Veiculos) {
    class Carro {
        nome;
        motor;
        constructor(nome) {
            this.nome = nome;
            this.motor = new Motores.Motor(3, 100);
        }
    }
    Veiculos.Carro = Carro;
})(Veiculos || (Veiculos = {}));
var Motores;
(function (Motores) {
    class Turbo {
        potencia;
        constructor(potencia) {
            this.potencia = potencia;
        }
        get potenciaTurbo() {
            return this.potencia;
        }
    }
    class Motor {
        ligado;
        cilindros;
        potencia;
        constructor(cilindros, potencia, turbo) {
            this.ligado = false;
            this.cilindros = cilindros;
            this.potencia = potencia + (turbo ? turbo.potenciaTurbo : 0);
        }
        set ligar(ligado) {
            this.ligado = ligado;
        }
        get ligar() {
            return this.ligado;
        }
        get potenciaTurbo() {
            return this.potencia;
        }
    }
    Motores.Motor = Motor;
})(Motores || (Motores = {}));
const carro1 = new Veiculos.Carro("Fusca");
console.log(carro1.nome);
console.log(carro1.motor);
