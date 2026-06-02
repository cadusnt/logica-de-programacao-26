import leia from 'readline-sync'

var nota1 = leia.questionInt("Digite a primeira nota: ");
var nota2 = leia.questionInt("Digite a segunda nota: ");
var nota3 = leia.questionInt("Digite a terceira nota: ");

var media = (nota1 + nota2 + nota3) / 3;
console.log("A media do aluno é " + media.toFixed(2));