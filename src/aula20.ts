// Herança
class Conta {
  public numero: number;
  public titular: string;

  constructor(numero: number, titular: string) {
    this.numero = numero;
    this.titular = titular;
  }
}

class ContaPessoaFisica extends Conta {}

class ContaPessoaJuridica extends Conta {}

const conta1 = new ContaPessoaFisica(123456789, "Bruna");
const conta2 = new ContaPessoaJuridica(987654321, "Elis");

console.log(conta1.titular);
console.log(conta2.titular);
