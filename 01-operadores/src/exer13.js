import leia from 'readline-sync'

var horas = leia.questionInt("Digite a quantidade de horas: ");

var soma = horas * 60;
var soma2 = horas * 3600;

console.log("O valor convertindo em minutos é: " + soma.toFixed(1));
console.log("O valor convertindo em segundos é: " + soma2.toFixed(1));