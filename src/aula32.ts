// Namespace é uma forma de organizar o código em blocos lógicos, evitando conflitos de nomes entre variáveis, funções e classes.
namespace Veiculos {
  export class Carro {
    nome: string;
    motor: Motores.Motor;
    constructor(nome: string) {
      this.nome = nome;
      this.motor = new Motores.Motor(100);
    }
  }
}

namespace Motores {
  class Turbo {
    private potencia: number;
    constructor(potencia: number) {
      this.potencia = potencia;
    }
    get potenciaTurbo() {
      return this.potencia;
    }
  }

  export class Motor {
    potencia: number;
    constructor(potencia: number) {
      this.potencia = potencia;
    }
  }
}

const carro1 = new Veiculos.Carro("Fusca");
console.log(carro1.nome);

console.log(carro1.motor.potencia);
