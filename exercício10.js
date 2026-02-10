var mensagem = "teste";

function exibirMensagem() {
    let outraMensagem = "Olá, mundo!";
    console.log(outraMensagem + " " + mensagem); // Acessa a variável global "mensagem"
};
mostrarMensagem();
console.log(outraMensagem + " " + mensagem); // Erro: outraMensagem is not defined