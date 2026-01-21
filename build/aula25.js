"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Conta {
    numero;
    titular;
    saldo;
    constructor(titular, saldo) {
        this.numero = this.gerarNumeroConta();
        this.titular = titular;
        this.saldo = saldo;
    }
    gerarNumeroConta() {
        return Math.floor(Math.random() * 100000) + 1;
    }
    get saldoConta() {
        return this.saldo;
    }
    set saldoConta(valor) {
        this.saldo = valor;
    }
    depositar(valor) {
        const total = valor + this.saldo;
        this.saldo = total;
        console.log(`O seu saldo é: ${this.saldo}`);
    }
    sacar(valor) {
        if (valor > this.saldo) {
            console.log("Saldo insuficiente");
            return;
        }
        const total = this.saldo - valor;
        this.saldo = total;
        console.log(`O seu saldo é: ${this.saldo}`);
    }
    info() {
        console.log(`Titular: ${this.titular}`);
        console.log(`Número: ${this.numero}`);
        console.log(`Saldo: ${this.saldo}`);
    }
}
class ContaPessoaFisica extends Conta {
    cpf;
    constructor(cpf, titular, saldo) {
        super(titular, saldo);
        this.cpf = cpf;
    }
    info() {
        console.log(`Tipo: Pessoa Física`);
        super.info();
        console.log(`CPF: ${this.cpf}`);
        console.log(`-------------------------`);
    }
    depositar(valor) {
        if (valor > 1000) {
            console.log("Valor de depósito muito alto");
            return;
        }
        super.depositar(valor);
    }
    sacar(valor) { }
}
class ContaPessoaJuridica extends Conta {
    cnpj;
    constructor(cnpj, titular, saldo) {
        super(titular, saldo);
        this.cnpj = cnpj;
    }
    info() {
        console.log(`Tipo: Pessoa Juridica`);
        super.info();
        console.log(`CNPJ: ${this.cnpj}`);
        console.log(`-------------------------`);
    }
    depositar(valor) {
        if (valor > 10000) {
            console.log("Valor de depósito muito alto");
            return;
        }
        super.depositar(valor);
    }
    sacar(valor) {
        super.sacar(valor);
    }
}
const conta1 = new ContaPessoaFisica(12398765400, "Bruna", 50);
const conta2 = new ContaPessoaJuridica(321987987, "Elis&Cia", 500);
console.log(conta1.saldoConta);
conta1.saldoConta = 200;
console.log(conta1.saldoConta);
