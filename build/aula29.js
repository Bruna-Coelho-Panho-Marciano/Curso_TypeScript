"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function f_teste(value, value1) {
    return [value, value1];
}
console.log(f_teste(10, " TypeScript"));
console.log(f_teste("Olá Mundo", 29));
console.log(f_teste(true, false));
class C_teste {
    valor;
    constructor(valor) {
        this.valor = valor;
    }
}
const classeTeste1 = new C_teste(100);
console.log(classeTeste1.valor);
const classeTeste2 = new C_teste("Generics em TypeScript");
console.log(classeTeste2.valor);
