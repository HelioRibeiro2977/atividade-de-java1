let nome = "helio ribeiro"; //variavel que armazena uma string
const idade = 21; // variavel que armazena numero
var cidade = "sao paulo"; //variavel que armazena uma string

//(constan) =   variavel que nao e nao e possivel mudar o valor  dela no meio do codigo
//

//(var) =  variavel que e possivel mudar o valor do dela no meio do codigo
//

//(let)  =  (var) porem mais atualizado por conta por que vai ser descotinuado
//

console.log(nome);
// mostra uma frase  com todas as variaveis  criadas 
console.log("meu nome é " + nome + ",eu tenho" + idade + "anos" + "eu nasci em" + cidade );

console.log(`"meu nome é "+{nome}+",eu tenho"+{idade}+"anos"+"eu nasci em"{+cidade}`);

let estaChovendo= false;  //variavel booleana que indica que esta falso o valor
let tanubaldo= true; // variavel boolena que indica que esta verdadeiro o valor

//varriavel undefined
let marca;
console.log(marca); // underfined

//variavel null
let endereco= null;

//tipo primitivo da variavel
//typeof
console.log(typeof idade);