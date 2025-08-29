console.log("bem-vindo");
const prompt= require("prompt-sync")();
let nome =prompt("digite seu nome:");
console.log(`seu nome é:${nome}`);

let idade =prompt("digite sua idade:");

if(idade >=18){
console.log(`voce e maior de idade`);
}
else{
console.log(`voce e menor de idade`);
}

let numero =prompt("digite um numero:");

if(numero >0){
console.log(`numero é positivo`);
}
else{
console.log(`numero é negativo`);
}

let nota =prompt("digite sua nota:");

if(nota >=60){
console.log(`aprovado`);
}
else{
console.log(`reprovado`);
}

let faxetaria =prompt("digite sua idade novamente:");

if(faxetaria <=12){
console.log(`criança`);
  if(nota <=17){
    console.log(`adolecente`);
}
}
else{
console.log(`adulto`);
}