import leia from 'readline-sync'

var anos = leia.questionInt("Digite seus anos vividos: ");

var dias = leia.questionInt("Digite seus dias vividos: ")

var meses = leia.questionInt("Digite seus meses vividos: ")

var anosT = anos * 365;
var mesesT = dias * 12;

var total = anosT + mesesT + dias
console.log(total)







