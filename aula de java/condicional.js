//operadores relacionais

//> (maior que)
//< (menor que)
//>= (maior ou igual a que)
// =< (menor ou igual a que)
// == (igualdade,sem verifiacar o tipo)
// === (igualdade estrita,verifiaca o tipo)
// != (diferente,sem verificar o tipo)
//!==(diferent eestrita, verifica o tipo)
let numero ="17"
if(numero == 17){
    console.log("ok");

}
if (numero ===255){
    console.log("ok 2")

}
let bool = "true";

if(bool ===true)
    
    if (numero ===255){
        console.log("sim estrou mo if");
     
}

//--------------------------------------------------------

let variavel1 ="2"
let variavel2 ="4"
let bool2 =false

if(variavel1 == 3){
    console.log(`variavel1 tem esse valor`);
}
else{
console.log(`variavel1 nao tem esse valor!`);
}

if(variavel1 == 2){
    console.log(`variavel1 tem esse valor`);
    if(variavel2 == 4){
        console.log(`variavel2 tem esse valor`);
    }else{
        console.log(`variavel2 nao tem esse valor!`);
    }
}else{
    console.log(`variavel1 nao tem esse valor!`);
}

// codicional (diferente)

console.log(1 != "1") //false(valores são iguais)
console.log(1 !== "1") //true (valores não são iguais)