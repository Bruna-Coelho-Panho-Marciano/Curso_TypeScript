// Namespace parte 3
namespace Veiculos {
  enum Cores {
    "Vermelho",
    "Azul",
    "Verde",
    "Preto",
    "Branco",
  }
  abstract class Carro {
    private nome: string;
    private motor: Motores.Motor;
    private cor: String;
    constructor(nome: string, motor: Motores.Motor, cor: Cores) {
      this.nome = nome;
      this.motor = motor;
      this.cor = Cores[cor];
    }

    public ligar() {
      this.motor.ligar = true;
    }

    public desligar() {
      this.motor.ligar = false;
    }

    get minhaCor() {
      return this.cor;
    }

    get nomeCarro() {
      return this.nome;
    }

    get estouLigado() {
      return this.motor.ligar ? "Sim" : "Não";
    }

    get minhaPotencia() {
      return this.motor.potenciaTurbo;
    }
  }
  export class CarroEsportivo extends Carro {
    constructor(nome: string, cor: Cores) {
      super(nome, new Motores.Motor(6, 300, new Motores.Turbo(100)), 2);
    }
  }

  export class CarroPopular extends Carro {
    constructor(nome: string, cor: Cores) {
      super(nome, new Motores.Motor(4, 120), 2);
    }
  }

  namespace Motores {
    export class Turbo {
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
}
const carro1 = new Veiculos.CarroEsportivo("Ferrari", 2);
console.log(`Nome: ${carro1.nomeCarro}`);
console.log(`Cor: ${carro1.minhaCor}`);
console.log(`Ligado: ${carro1.estouLigado}`);
console.log(`Potência: ${carro1.minhaPotencia} `);
console.log("-------------------------");

const Carro2 = new Veiculos.CarroPopular("Palio", 4);
console.log(`Nome: ${Carro2.nomeCarro}`);
console.log(`Cor: ${Carro2.minhaCor}`);
console.log(`Ligado: ${Carro2.estouLigado}`);
console.log(`Potência: ${Carro2.minhaPotencia} `);
