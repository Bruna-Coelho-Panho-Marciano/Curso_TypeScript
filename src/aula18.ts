// Métodos de classes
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

  // Método para exibir informações do computador
  info(): void {
    console.log(`Nome: ${this.nome}`);
    console.log(`RAM: ${this.ram}`);
    console.log(`CPU: ${this.cpu}`);
    console.log(`Ligado: ${this.ligado ? "Sim" : "Não"}`);
    console.log("-----------------------");
  }

  ligar(): void {
    this.ligado = true;
  }

  desligar(): void {
    this.ligado = false;
  }
}

// Instânciar uma classe
const computador1 = new Computador("LG", 64, 10);
const computador2 = new Computador("Samsung", 32, 8);
const computador3 = new Computador("Dell", 16, 6);

computador1.info();
computador2.info();
computador3.info();

console.log(computador1);
console.log(computador2);
console.log(computador3);
