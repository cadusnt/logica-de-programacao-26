import leia from 'readline-sync'

var largura = leia.questionFloat("Digite a largura do retangulo: ");

var altura = leia.questionFloat("Digite a altura do retangulo: ");

var area = largura * altura;
console.log(area)
