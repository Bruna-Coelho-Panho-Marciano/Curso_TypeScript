// Programação Orientada a Objetos(POO)
class Computador {
  nome: string = "";
  ram: number = 0;
  cpu: number = 0;
  ligado: boolean = false;

  constructor() {}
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
