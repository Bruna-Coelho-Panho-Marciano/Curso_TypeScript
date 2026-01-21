// Interface
interface Curso {
  titulo: string;
  descricao: string;
  aulas: number;
  maxAlunos: number;
  iniciarCurso?(teste: string): void; // "?" método opcional
}

// Extends - Herança de Interface
interface cursoProgramacao extends Curso {
  aulas: number;
  maxAlunos: number;
}

interface cursoArtes extends Curso {
  aulas: number;
  maxAlunos: number;
}

let curso1: Curso;
let curso2: Curso;
let curso3: Curso;

curso1 = {
  titulo: "TypeScript",
  descricao: "Curso de TypeScript",
  aulas: 10,
  maxAlunos: 100,
  iniciarCurso(teste: string) {},
};

curso2 = {
  titulo: "JavaScript",
  descricao: "Curso de JavaScript",
  aulas: 15,
  maxAlunos: 150,
  iniciarCurso(teste: string) {},
};

curso3 = {
  titulo: "Python",
  descricao: "Curso de Python",
  aulas: 20,
  maxAlunos: 200,
  iniciarCurso() {},
};

console.log(curso1);
console.log(curso2);
console.log(curso3);
