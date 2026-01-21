// Parâmetros Rest com Spread usando "..."
function fsoma(...numeros: number[]) {
  let total: number = 0;
  numeros.forEach((e) => {
    total += e;
  });
  return total;
}

console.log(fsoma(10, 20, 40, 60, 80));

// Mesma função usando for of
function fsoma2(...numeros: number[]) {
  let total: number = 0;
  for (let numero of numeros) {
    total += numero;
  }
  return total;
}

console.log(fsoma2(10, 20, 30, 40, 50));
