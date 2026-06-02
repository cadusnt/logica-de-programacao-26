import leia from 'readline-sync'

var numero = leia.questionInt("Digite o numero: ");

var soma = numero + leia.questionInt("Digite outro numero: ")
console.log("A soma dos 2 numeros fica " + soma)

var numero = leia.questionInt("Digite o numero: ");

var multi = numero * leia.questionInt("Digite outro numero: ")
console.log("A multiplicação dos 2 numeros fica " + multi);

var numero = leia.questionInt("Digite o numero: ");

var dive = numero / leia.questionInt("Digite outro numero: ")
console.log("A divisão dos 2 numeros fica " + dive);

var numero = leia.questionInt("Digite o numero: ");

var sub = numero - leia.questionInt("Digite outro numero: ")
console.log("A subtraçao dos 2 numeros fica " + sub);