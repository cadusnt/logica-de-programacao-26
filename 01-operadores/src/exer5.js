import leia from 'readline-sync'

var celcius = leia.questionFloat("Digite a temperatura em Graus Celcius: ")

var farehaint = (celcius * 1.8) + 32;
var kelvin = (celcius + 273.15)

console.log(`Celcius para farehaint é: ${farehaint}`);
console.log(`celcius para kevin é: ${kelvin}`);


