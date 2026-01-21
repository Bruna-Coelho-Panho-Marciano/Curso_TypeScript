// Parâmetros Padrões utilizando "="
function soma(n1: number = 0, n2: number = 0): number {
  return n1 + n2;
}
console.log(soma(5, 5));

// Parâmetro opcional utilizando "?"
function novoUser(user: string, pass: string, nome?: string): void {
  let dados = { user, pass, nome };
  console.log(dados);
}

novoUser("bruna", "123");
