"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const objeto = {
    cor1: "Verde",
    cor2: "Amarelo",
    cor3: "Azul",
    cor4: "Branco",
};
let { cor1, cor2, cor3, cor4 } = objeto;
console.log(cor1);
console.log(cor2);
console.log(cor3);
console.log(cor4);
console.log("-----");
let [num1, num2 = 0, num3 = 0] = [10];
console.log(num1);
console.log(num2);
console.log(num3);
