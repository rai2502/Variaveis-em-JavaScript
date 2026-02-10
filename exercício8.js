// var:
//Tem escopo de função, não de bloco; Pode ser redeclarada; 
//Pode causar confusão em if, for, etc.

// let: 
//Tem escopo de bloco ({ }); Pode ser alterada, mas não redeclarada;

// const:
//Também tem escopo de bloco; Ideal para valores que não devem mudar.


if (true) {
  var nome = "Raí";
}

console.log(nome); 
if (true) {
  let idade = 17;
}
// console.log(idade); // ERRO: idade não existe fora do bloco

if (true) {
  const cidade = "São Paulo";
}
// console.log(cidade); // ERRO: cidade não existe fora do bloco
