//Object em TypeScript
let dados: object = ([] = [
  {
    nome: "Bruna",
    idade: 32,
    cidade: "Araçuaí",
    ola: () => {
      console.log("Olá mundo!");
    },
    info: (rg: string) => {
      console.log(rg);
    },
  },
  {
    nome: "Bruno",
    idade: 40,
    cidade: "Ouro Branco",
    ola: () => {
      console.log("Olá mundo!");
    },
    info: (rg: string) => {
      console.log(rg);
    },
  },
]);

console.log(typeof dados);
//console.log(dados[0].nome);
//console.log(dados[0].idade);
//console.log(dados[0].cidade);
//dados[0].ola();
//dados[0].info("12.345.678-9");
