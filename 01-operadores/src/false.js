import leia from "readline-sync"

var numeroSecreto = Math.floor(Math.random() * 100) + 1

var tentativa 
var qtdtenttiva = 0

while (tentativa != numeroSecreto){
    tentativa = leia.questionInt("Adivinhe o numero de 0 a 100: ");
    
    if (tentativa > numeroSecreto) {

    console.log("o numero é maior")
} if (tentativa < numeroSecreto) {
    console.log("o numero é menor");
}
}
console.log("Parabens, Voce acertou!!!");