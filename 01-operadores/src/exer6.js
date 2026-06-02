import leia from 'readline-sync'

var valorc1 = leia.questionFloat("O valor da corrida 1 é: ");
var valorc2 = leia.questionFloat("O valor da corrida 2 é: ");
var valorc3 = leia.questionFloat("O valor da corrida 3 é: ");
var valorc4 = leia.questionFloat("O valor da corrida 4 é: ");
var valorc5 = leia.questionFloat("O valor da corrida 5 é: ");

var desconto1 = valorc1 * 0.25;
var desconto2 = valorc2 * 0.25;
var desconto3 = valorc3 * 0.25;
var desconto4 = valorc4 * 0.25;
var desconto5 = valorc5 * 0.25;

console.log(desconto1);
console.log(desconto2);
console.log(desconto3);
console.log(desconto4);
console.log(desconto5);
