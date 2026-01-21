enum dias {
  domingo = 0,
  segunda = 1,
  terca = 2,
  quarta = 3,
  quinta = 4,
  sexta = 5,
  sabado = 6,
}
console.log(dias.domingo);
console.log(dias["domingo"]);
console.log(dias[1]);

const d = new Date(); //data atual
console.log(d.getDate()); //dia do mês(1-31)
console.log(dias[d.getDay()]); //dia da semana(0-6)
console.log(dias[d.getMonth()]); //mês do ano(0-11)

enum cores {
  branco = "#fff",
  preto = "#000",
  vermelho = "#ff0000",
  verde = "#00ff00",
  azul = "#0000ff",
}
console.log(cores.branco); //#fff
console.log(cores["vermelho"]); //#ff0000
console.log(cores.azul); //#0000ff

enum tipoUsuario {
  USER,
  ADMIN,
  SUPER,
}

console.log(tipoUsuario.USER); //0
console.log(tipoUsuario.ADMIN); //1
console.log(tipoUsuario.SUPER); //2
console.log(tipoUsuario[0]); //USER
console.log(tipoUsuario[1]); //ADMIN
console.log(tipoUsuario[2]); //SUPER

const tp: tipoUsuario = tipoUsuario.SUPER;
console.log(tp); //2
