"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const teste = (txt) => {
    console.log(txt);
};
teste("Função de Seta em TypeScript");
teste();
const soma2 = (n1, n2) => {
    return n1 + n2;
};
console.log(soma2(10, 20));
const soma3 = (n) => {
    let s = 0;
    n.forEach((e) => {
        s += e;
    });
    return s;
};
let numbers = [10, 20, 30, 40, 50];
console.log(soma3(numbers));
