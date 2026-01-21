"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Computador {
    id;
    nome = "";
    ram = 0;
    cpu = 0;
    ligado = false;
    constructor(nome, ram, cpu) {
        this.nome = nome;
        this.ram = ram;
        this.cpu = cpu;
        this.ligado = false;
        this.id = 0;
    }
    info() {
        console.log(`Nome: ${this.nome}`);
        console.log(`RAM: ${this.ram}`);
        console.log(`CPU: ${this.cpu}`);
        console.log(`Ligado: ${this.ligado ? "Sim" : "Não"}`);
        console.log("-----------------------");
    }
    ligar() {
        this.ligado = true;
    }
    desligar() {
        this.ligado = false;
    }
    upgradeRam(qtde) {
        if (qtde >= 0 && qtde <= 1000) {
            this.ram = qtde;
            console.log(`RAM atualizada para ${this.ram} GB.`);
        }
        else {
            console.log("A nova RAM deve ser maior que a atual.");
        }
    }
}
const computador1 = new Computador("LG", 64, 10);
const computador2 = new Computador("Samsung", 32, 8);
const computador3 = new Computador("Dell", 16, 6);
computador1.ligar();
computador3.ligar();
computador1.upgradeRam(128);
computador2.upgradeRam(-16);
computador1.info();
computador2.info();
computador3.info();
