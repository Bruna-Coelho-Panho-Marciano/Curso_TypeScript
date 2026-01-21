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
}
const computador1 = new Computador("LG", 64, 10);
const computador2 = new Computador("Samsung", 32, 8);
const computador3 = new Computador("Dell", 16, 6);
console.log(computador1);
console.log(computador2);
console.log(computador3);
