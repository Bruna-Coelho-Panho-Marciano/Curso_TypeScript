"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Computador {
    nome = "";
    ram = 0;
    cpu = 0;
    ligado = false;
    constructor() { }
}
const computador1 = new Computador();
const computador2 = new Computador();
const computador3 = new Computador();
computador1.nome = "Computador Gamer";
computador2.nome = "Computador Samsung";
computador3.nome = "Computador Dell";
console.log(computador1.nome);
console.log(computador2.nome);
console.log(computador3.nome);
