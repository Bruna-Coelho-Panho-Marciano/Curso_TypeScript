"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function saudacao(nome) {
    return `Olá, ${nome}! Seja bem-vindo(a)!`;
}
console.log(saudacao("Bruna"));
function teste() {
    console.log("Função teste executada!");
}
teste();
function logar(user, pass) {
    console.log(`User...: $(user)`);
    console.log(`Senha...: $(pass)`);
}
let user = "admin";
let pass = "12345";
logar(user, pass);
function soma2(n1, n2) {
    return n1 + n2;
}
console.log(soma2(10, 20));
