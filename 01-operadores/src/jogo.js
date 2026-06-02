import leia from "readline-sync"

var numeroSecreto = Math.floor(Math.random() * 100) + 1

var tentativa;
var qtdtenttiva = 0;

console.log("=======JOGO NUMERO MÁGICO======")

do {
    tentativa = leia.questionInt("Digite sua tentativa: ");
    qtdtentativas++;

    if(tentativa > numeroMagico) {
        console.log("O numero mágico MENOR!!")
    }else if(tentativa < numeroMagico) {
        console.log("O numero mágico é MAIOR!!!")
    }else {
        console.log("Parabens!! Voce acertou o numero mágico!!!")
        console.log("E só precisou de" + qtdtentativas + "tentativas!");
    }

}while(tentativa !== numeroMagico);
