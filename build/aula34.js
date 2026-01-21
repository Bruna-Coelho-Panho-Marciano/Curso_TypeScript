"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Veiculos;
(function (Veiculos) {
    let Cores;
    (function (Cores) {
        Cores[Cores["Vermelho"] = 0] = "Vermelho";
        Cores[Cores["Azul"] = 1] = "Azul";
        Cores[Cores["Verde"] = 2] = "Verde";
        Cores[Cores["Preto"] = 3] = "Preto";
        Cores[Cores["Branco"] = 4] = "Branco";
    })(Cores || (Cores = {}));
    class Carro {
        nome;
        motor;
        cor;
        constructor(nome, motor, cor) {
            this.nome = nome;
            this.motor = motor;
            this.cor = Cores[cor];
        }
        ligar() {
            this.motor.ligar = true;
        }
        desligar() {
            this.motor.ligar = false;
        }
        get minhaCor() {
            return this.cor;
        }
        get nomeCarro() {
            return this.nome;
        }
        get estouLigado() {
            return this.motor.ligar ? "Sim" : "Não";
        }
        get minhaPotencia() {
            return this.motor.potenciaTurbo;
        }
    }
    class CarroEsportivo extends Carro {
        constructor(nome, cor) {
            super(nome, new Motores.Motor(6, 300, new Motores.Turbo(100)), 2);
        }
    }
    Veiculos.CarroEsportivo = CarroEsportivo;
    class CarroPopular extends Carro {
        constructor(nome, cor) {
            super(nome, new Motores.Motor(4, 120), 2);
        }
    }
    Veiculos.CarroPopular = CarroPopular;
    let Motores;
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
        Motores.Turbo = Turbo;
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
})(Veiculos || (Veiculos = {}));
const carro1 = new Veiculos.CarroEsportivo("Ferrari", 2);
console.log(`Nome: ${carro1.nomeCarro}`);
console.log(`Cor: ${carro1.minhaCor}`);
console.log(`Ligado: ${carro1.estouLigado}`);
console.log(`Potência: ${carro1.minhaPotencia} `);
console.log("-------------------------");
const Carro2 = new Veiculos.CarroPopular("Palio", 4);
console.log(`Nome: ${Carro2.nomeCarro}`);
console.log(`Cor: ${Carro2.minhaCor}`);
console.log(`Ligado: ${Carro2.estouLigado}`);
console.log(`Potência: ${Carro2.minhaPotencia} `);
