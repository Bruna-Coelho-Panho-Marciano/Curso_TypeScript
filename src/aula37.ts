//Modificador Static de POO é uma palavra reservada em TypeScript . Isso significa que você pode acessar membros estáticos sem criar uma instância da classe.
const { Globais } = require("./Globais");
console.log(Globais.teste);
console.log("-----------");
Globais.teste = 10;
console.log(Globais.teste);
