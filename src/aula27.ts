// Interface e Objetos Literais
interface Curso {
  titulo: string;
  descricao: string;
  aulas: number;
  maxAlunos: number;
}

let curso1: Curso;
let curso2: Curso;

curso1 = {
  titulo: "TypeScript",
  descricao: "Curso de TypeScript",
  aulas: 10,
  maxAlunos: 100,
};
curso2 = {
  titulo: "JavaScript",
  descricao: "Curso de JavaScript",
  aulas: 15,
  maxAlunos: 150,
};

console.log(curso1);
console.log(curso2);
