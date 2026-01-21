// Programação Orientada a Objetos(POO)
class Computador {
  nome: string = "";
  ram: number = 0;
  cpu: number = 0;
  ligado: boolean = false;

  // Método construtor
  constructor(nome: string, ram: number, cpu: number) {
    this.nome = nome;
    this.ram = ram;
    this.cpu = cpu;
    this.ligado = false;
  }
}

// Instânciar uma classe
const computador1 = new Computador("LG", 64, 10);
const computador2 = new Computador("Samsung", 32, 8);
const computador3 = new Computador("Dell", 16, 6);

console.log(computador1);
console.log(computador2);
console.log(computador3);
