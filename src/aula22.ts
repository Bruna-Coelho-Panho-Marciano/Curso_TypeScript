// Herança
// Herança
class Conta {
  protected numero: number;
  protected titular: string;

  constructor(titular: string) {
    this.numero = this.gerarNumeroConta();
    this.titular = titular;
  }

  private gerarNumeroConta(): number {
    return Math.floor(Math.random() * 100000) + 1;
  }

  info() {
    console.log(`Titular: ${this.titular}`);
    console.log(`Número: ${this.numero}`);
    console.log(`-------------------------`);
  }
}

class ContaPessoaFisica extends Conta {
  cpf: number;

  constructor(cpf: number, titular: string) {
    super(titular);
    this.cpf = cpf;
    console.log(`Conta Pessoa Física criada para: ${titular}`);
  }
}

class ContaPessoaJuridica extends Conta {
  cnpj: number;

  constructor(cnpj: number, titular: string) {
    super(titular);
    this.cnpj = cnpj;
    console.log(`Conta Pessoa Juridica criada para: ${titular}`);
  }
}

const conta1 = new ContaPessoaFisica(12398765400, "Bruna");
const conta2 = new ContaPessoaJuridica(321987987, "Elis&Cia");

conta1.info();
conta2.info();
