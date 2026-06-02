import leia from 'readline-sync'

var eleitores = leia.questionInt("Digite os numeros total dos eleitores de tijucas: ")
var votosB = leia.questionInt("Digite os votos brancos: ")
var votosN = leia.questionInt("Digite os votos nulos: ")
var votosV = leia.questionInt("Digite os votos validos: ")


var porcentagemB = (votosB / eleitores) * 100 
var porcentagemN = (votosN / eleitores) * 100
var porcentagemV = (votosV / eleitores) * 100

console.log(`Porcentual de votos brancos: ${porcentagemB}`);
console.log(`Porcentagem de votos nulos: ${porcentagemN}`);
console.log(`Porcentagem de votos validos: ${porcentagemV}`);