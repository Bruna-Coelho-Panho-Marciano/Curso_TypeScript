// Módulos é uma forma de organizar o código em arquivos separados, facilitando a manutenção e reutilização do código.
const { Pessoa, Objeto } = require("./Classes");

const pessoa1 = new Pessoa("Bruna", 1.65);
const objeto1 = new Objeto("Cadeira");

console.log(pessoa1);
console.log(objeto1);
