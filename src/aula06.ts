let numeros: number[] = [10, 20, 30, 40, 50];
//let numeros: Array<number | string> = [10, 20, 30, 40, 50,"Bruna"];
//let numeros:(number | string)[] = [10, 20, 30, 40, 50,"Bruna"];
numeros.push(60);
numeros.unshift(5); //adiciona no início
numeros.pop(); //remove do final
numeros.shift(); //remove do início
console.log(numeros);

let numeros_readonly: ReadonlyArray<number> = [100, 200, 300, 400, 500]; //array somente de leitura
console.log(numeros_readonly);
