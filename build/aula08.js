"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let dados = ([] = [
    {
        nome: "Bruna",
        idade: 32,
        cidade: "Araçuaí",
        ola: () => {
            console.log("Olá mundo!");
        },
        info: (rg) => {
            console.log(rg);
        },
    },
    {
        nome: "Bruno",
        idade: 40,
        cidade: "Ouro Branco",
        ola: () => {
            console.log("Olá mundo!");
        },
        info: (rg) => {
            console.log(rg);
        },
    },
]);
console.log(typeof dados);
