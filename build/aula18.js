"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Computador {
    nome = "";
    ram = 0;
    cpu = 0;
    ligado = false;
    constructor(nome, ram, cpu) {
        this.nome = nome;
        this.ram = ram;
        this.cpu = cpu;
        this.ligado = false;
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
}
const computador1 = new Computador("LG", 64, 10);
const computador2 = new Computador("Samsung", 32, 8);
const computador3 = new Computador("Dell", 16, 6);
computador1.info();
computador2.info();
computador3.info();
console.log(computador1);
console.log(computador2);
console.log(computador3);
