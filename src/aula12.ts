//Funções
function saudacao(nome: string): string {
  return `Olá, ${nome}! Seja bem-vindo(a)!`;
}
console.log(saudacao("Bruna"));

function teste(): void {
  console.log("Função teste executada!");
}
teste();

function logar(user: string, pass: string): void {
  console.log(`User...: $(user)`);
  console.log(`Senha...: $(pass)`);
}

let user: string = "admin";
let pass: string = "12345";
logar(user, pass);

function soma2(n1: number, n2: number): number {
  return n1 + n2;
}

console.log(soma2(10, 20));
