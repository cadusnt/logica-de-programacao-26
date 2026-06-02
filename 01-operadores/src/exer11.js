import leia from 'readline-sync'

var salario = leia.questionInt("Qual o salario do funcionario?: ")

var soma = salario * 1.15;

console.log("O aumento de salario do funcionario ficou: " + soma.toFixed(2))