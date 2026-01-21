// Classes Abstratas
abstract class Conta {
  private readonly numero: number;
  protected titular: string;
  private saldo: number;

  constructor(titular: string, saldo: number) {
    this.numero = this.gerarNumeroConta();
    this.titular = titular;
    this.saldo = saldo;
  }

  private gerarNumeroConta(): number {
    return Math.floor(Math.random() * 100000) + 1;
  }

  //Getter
  get saldoConta(): number {
    return this.saldo;
  }

  //Setter
  set saldoConta(valor: number) {
    this.saldo = valor;
  }

  protected depositar(valor: number) {
    const total = valor + this.saldo;
    this.saldo = total;
    console.log(`O seu saldo é: ${this.saldo}`);
  }

  protected sacar(valor: number) {
    if (valor > this.saldo) {
      console.log("Saldo insuficiente");
      return;
    }
    const total = this.saldo - valor;
    this.saldo = total;
    console.log(`O seu saldo é: ${this.saldo}`);
  }

  protected info() {
    console.log(`Titular: ${this.titular}`);
    console.log(`Número: ${this.numero}`);
    console.log(`Saldo: ${this.saldo}`);
  }
}

class ContaPessoaFisica extends Conta {
  cpf: number;

  constructor(cpf: number, titular: string, saldo: number) {
    super(titular, saldo);
    this.cpf = cpf;
  }

  info() {
    console.log(`Tipo: Pessoa Física`);
    super.info();
    console.log(`CPF: ${this.cpf}`);
    console.log(`-------------------------`);
  }

  public depositar(valor: number) {
    if (valor > 1000) {
      console.log("Valor de depósito muito alto");
      return;
    }
    super.depositar(valor);
  }

  public sacar(valor: number) {}
}

class ContaPessoaJuridica extends Conta {
  cnpj: number;

  constructor(cnpj: number, titular: string, saldo: number) {
    super(titular, saldo);
    this.cnpj = cnpj;
  }

  info() {
    console.log(`Tipo: Pessoa Juridica`);
    super.info();
    console.log(`CNPJ: ${this.cnpj}`);
    console.log(`-------------------------`);
  }

  public depositar(valor: number) {
    if (valor > 10000) {
      console.log("Valor de depósito muito alto");
      return;
    }
    super.depositar(valor);
  }

  public sacar(valor: number) {
    super.sacar(valor);
  }
}

const conta1 = new ContaPessoaFisica(12398765400, "Bruna", 50);
const conta2 = new ContaPessoaJuridica(321987987, "Elis&Cia", 500);

// Getter
console.log(conta1.saldoConta);

// Setter
conta1.saldoConta = 200;
console.log(conta1.saldoConta);
