// oi

/* 
 ooi
 eai
*/ 

const nome = "Sales";
let idade = 19;
const estudante = false;
const endereco = null;

console.log(nome);
console.log(idade);
console.log(estudante);
console.log(endereco);

console.log(typeof nome);
console.log(typeof idade);
console.log(typeof estudante);

const soma = 10 + 5;
const subtracao = 10 - 5;
const multiplicacao = 10 * 5;
const divisao = 10 / 5;

console.log(soma, subtracao, multiplicacao, divisao);


idade = 19;
console.log(idade >= 18);
console.log(idade === 18);
console.log(idade !== 20);

// "||""      "ou"
// "&&"       "e"

const nota = 10;

if (nota <= 5 || nota > 9) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}