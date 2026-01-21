// Namespace parte 2
namespace Veiculos {
  export abstract class Carro {
    nome: string;
    motor: Motores.Motor;
    constructor(nome: string) {
      this.nome = nome;
      this.motor = new Motores.Motor(3, 100);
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
    private ligado: boolean;
    private cilindros: number;
    private potencia: number;
    constructor(cilindros: number, potencia: number, turbo?: Turbo) {
      this.ligado = false;
      this.cilindros = cilindros;
      this.potencia = potencia + (turbo ? turbo.potenciaTurbo : 0);
    }

    set ligar(ligado: boolean) {
      this.ligado = ligado;
    }

    get ligar() {
      return this.ligado;
    }

    get potenciaTurbo() {
      return this.potencia;
    }
  }
}

const carro1 = new Veiculos.Carro("Fusca");
console.log(carro1.nome);

console.log(carro1.motor);
