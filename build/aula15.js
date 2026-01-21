"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function fsoma(...numeros) {
    let total = 0;
    numeros.forEach((e) => {
        total += e;
    });
    return total;
}
console.log(fsoma(10, 20, 40, 60, 80));
function fsoma2(...numeros) {
    let total = 0;
    for (let numero of numeros) {
        total += numero;
    }
    return total;
}
console.log(fsoma2(10, 20, 30, 40, 50));
