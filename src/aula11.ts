// Type Assertion e Typecast
let nvalor: number;
let svalor: string;
let uvalor: unknown;

uvalor = 10;
nvalor = 10;

svalor = nvalor.toString(); //typecast de number para string
console.log(typeof svalor);
console.log(svalor);

nvalor = Number.parseInt(svalor); //typecast de string para number

nvalor = <number>(<unknown>svalor); //type assertion de string para unknown e depois para number

//nvalor=<number>uvalor;
svalor = <string>uvalor;
svalor += 10;

console.log(typeof uvalor);
console.log(uvalor);

console.log(typeof nvalor);
console.log(nvalor);

console.log(typeof svalor);
console.log(svalor);
