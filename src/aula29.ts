// Generics é uma forma de criar componentes reutilizáveis que funcionam com vários tipos de dados, mantendo a tipagem forte.
function f_teste<T, U>(value: T, value1: U): [T, U] {
  return [value, value1];
}
console.log(f_teste<number, string>(10, " TypeScript"));
console.log(f_teste<string, number>("Olá Mundo", 29));
console.log(f_teste<boolean, boolean>(true, false));

class C_teste<T> {
  public valor: T;
  constructor(valor: T) {
    this.valor = valor;
  }
}

const classeTeste1 = new C_teste<number>(100);
console.log(classeTeste1.valor);

const classeTeste2 = new C_teste<string>("Generics em TypeScript");
console.log(classeTeste2.valor);
