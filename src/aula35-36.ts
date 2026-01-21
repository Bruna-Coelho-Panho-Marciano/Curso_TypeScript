// Desestruturação é a forma de extrair valores de arrays ou propriedades de objetos em variáveis distintas.
// Pode ser feita tanto em arrays quanto em objetos.
// No caso de objetos, a desestruturação é feita com chaves {}.
const objeto = {
  cor1: "Verde",
  cor2: "Amarelo",
  cor3: "Azul",
  cor4: "Branco",
};

let { cor1, cor2, cor3, cor4 } = objeto;
console.log(cor1);
console.log(cor2);
console.log(cor3);
console.log(cor4);

console.log("-----");

// No caso de arrays, a desestruturação é feita com colchetes [].
let [num1, num2 = 0, ...num3] = [10, 20, 30, 40, 50, 60, 70, 80, 90];
console.log(num1);
console.log(num2);
console.log(num3);

console.log("-----");

const cores = () => {
  return ["Vermelho", "Laranja", "Roxo", "Rosa"];
};

let [cor1a, cor2a, cor3a, cor4a] = cores();
console.log(cor1a);
console.log(cor2a);
console.log(cor3a);
console.log(cor4a);

console.log("-----");

let texto = "Curso de TypeScript";
let [...t] = texto.split(" ");
let [palavra1, palavra2, palavra3] = texto.split(" ");
console.log(palavra1);
console.log(palavra2);
console.log(palavra3);
console.log(t);
