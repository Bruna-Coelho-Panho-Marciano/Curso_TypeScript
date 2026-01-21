"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Conta {
    numero;
    titular;
    constructor(titular) {
        this.numero = this.gerarNumeroConta();
        this.titular = titular;
    }
    gerarNumeroConta() {
        return Math.floor(Math.random() * 100000) + 1;
    }
    info() {
        console.log(`Titular: ${this.titular}`);
        console.log(`Número: ${this.numero}`);
        console.log(`-------------------------`);
    }
}
class ContaPessoaFisica extends Conta {
    cpf;
    constructor(cpf, titular) {
        super(titular);
        this.cpf = cpf;
        console.log(`Conta Pessoa Física criada para: ${titular}`);
    }
}
class ContaPessoaJuridica extends Conta {
    cnpj;
    constructor(cnpj, titular) {
        super(titular);
        this.cnpj = cnpj;
        console.log(`Conta Pessoa Juridica criada para: ${titular}`);
    }
}
const conta1 = new ContaPessoaFisica(12398765400, "Bruna");
const conta2 = new ContaPessoaJuridica(321987987, "Elis&Cia");
conta1.info();
conta2.info();
