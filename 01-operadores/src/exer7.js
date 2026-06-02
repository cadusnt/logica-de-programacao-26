import leia from 'readline-sync'

var valor = leia.question("Qual o valor do produto: ");

if (valor > 20) {
    valorvenda = valor * 1.45;
}else {
    valorvenda = valor * 1.45;
}
console.log("Valor da venda: R$" + valor.tofixed(2));

