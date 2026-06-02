import leia from 'readline-sync'

var idade = leia.questionInt("Digite sua idade: ");

if (idade >= 18){
    console.log("Voce é maior de idade");
}else{
    console.log("Voce é menor de idade")
}




