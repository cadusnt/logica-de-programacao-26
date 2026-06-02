import leia from 'readline-sync'

var metros = leia.questionInt("Digite o numero em metros: ")

var soma = metros * 100;

var soma2 = metros * 1000;

console.log("seu numero em centimetros é " + soma);
console.log("seu numero em milimetros é:" + soma2);