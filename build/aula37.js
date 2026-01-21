"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const { Globais } = require("./Globais");
console.log(Globais.teste);
console.log("-----------");
Globais.teste = 10;
console.log(Globais.teste);
