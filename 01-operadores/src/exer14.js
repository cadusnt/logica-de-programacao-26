import leia from 'readline-sync'

var distan = leia.questionInt("Digite a distancia percorrida em km: ");

var litros = leia.questionInt("Digite a quantidade de combustivel gasto: ");

var soma = distan / litros;

console.log("A media de combustivel gasto por km é: " + soma.toFixed(2));