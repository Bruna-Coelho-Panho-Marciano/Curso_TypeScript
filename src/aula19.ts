// Modificador de acesso: public, private, protected
class Computador {
  private id: number;
  public nome: string = "";
  private ram: number = 0;
  private cpu: number = 0;
  protected ligado: boolean = false;

  // Método construtor
  constructor(nome: string, ram: number, cpu: number) {
    this.nome = nome;
    this.ram = ram;
    this.cpu = cpu;
    this.ligado = false;
    this.id = 0;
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

  upgradeRam(qtde: number): void {
    if (qtde >= 0 && qtde <= 1000) {
      this.ram = qtde;
      console.log(`RAM atualizada para ${this.ram} GB.`);
    } else {
      console.log("A nova RAM deve ser maior que a atual.");
    }
  }
}

// Instânciar uma classe
const computador1 = new Computador("LG", 64, 10);
const computador2 = new Computador("Samsung", 32, 8);
const computador3 = new Computador("Dell", 16, 6);

computador1.ligar();
computador3.ligar();

computador1.upgradeRam(128);
computador2.upgradeRam(-16);

computador1.info();
computador2.info();
computador3.info();
