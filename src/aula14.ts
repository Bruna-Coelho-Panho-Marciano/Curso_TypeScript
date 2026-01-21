// Arrow Function ou Função de Seta em TypeScript. Função Anônima
const teste = (txt?: string): void => {
  console.log(txt);
};
teste("Função de Seta em TypeScript");
teste();

// Arrow Function com Retorno
const soma2 = (n1: number, n2: number): number => {
  return n1 + n2;
};
console.log(soma2(10, 20));

// Arrow Function com Array como Parâmetro
const soma3 = (n: number[]): number => {
  let s: number = 0;
  n.forEach((e) => {
    s += e;
  });
  return s;
};

let numbers: number[] = [10, 20, 30, 40, 50];

console.log(soma3(numbers));
