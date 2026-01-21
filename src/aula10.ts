// Diferença entre NULL(nulo),UNDDEFINED(indefinido) e UNKNOWN(desconhecido)
let variavelNull: null = null;
let variavelUndefined: undefined = undefined;
let variavelUnknown: unknown = "Pode ser qualquer coisa";

let vname: string | null;
vname = null;
console.log(vname);

let vname2: any;
console.log(vname2);

let vname3: unknown = vname; //unknown só pode ser atribuído a si mesmo ou any
let vnum: any = vname3;
console.log(vname3);
