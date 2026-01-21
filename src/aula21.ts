// Herança
class Conta {
  public numero: number;
  public titular: string;

  constructor(titular: string) {
    this.numero = this.gerarNumeroConta();
    this.titular = titular;
  }

  gerarNumeroConta(): number {
    return Math.floor(Math.random() * 100000) + 1;
  }
}

class ContaPessoaFisica extends Conta {
  cpf: number;

  constructor(cpf: number, titular: string) {
    super(titular);
    this.cpf = cpf;
  }
}

class ContaPessoaJuridica extends Conta {
  cnpj: number;

  constructor(cnpj: number, titular: string) {
    super(titular);
    this.cnpj = cnpj;
  }
}

const conta1 = new ContaPessoaFisica(12398765400, "Bruna");
const conta2 = new ContaPessoaJuridica(321987987, "Elis&Cia");

console.log(conta1);
console.log(conta2);
