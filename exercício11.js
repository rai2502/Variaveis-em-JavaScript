var nome = "Ana";

function mostrarNome() {
    var nome = "Carlos";
    console.log(nome); // Exibe "Carlos", pois está dentro da função
}
mostrarNome();
console.log(nome); // Exibe "Ana", pois a variável global não foi alterada

//Não tem alteração