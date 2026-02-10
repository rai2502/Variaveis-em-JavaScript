function testeEscopo() {
    var a = 10;
    if (true) {
        let b = 20;
        console.log(a); // 10
        console.log(b); // 20
    }
    console.log(a); // 10
    console.log(b); // não foi definido
}
testeEscopo();

// Explicação: não foi definida a variavel B.