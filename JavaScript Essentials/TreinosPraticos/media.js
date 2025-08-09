import prompt from 'prompt-sync';
const ler = prompt();

console.log('== PROGRAMA CALCULA MÉDIA ==');

console.log('\nInsira a primeira nota:');
let nota1 = Number(ler());

console.log('\nInsira a segunda nota:');
let nota2 = Number(ler());

console.log('\nInsira a terceira nota:');
let nota3 = Number(ler());

let media = (nota1 + nota2 + nota3) / 3;

let situacao = '';
if (media >= 6) {
    situacao = 'Aprovado!!!!';
}
else if (media >= 3 && media < 6) {
    situacao = 'de DP';
}
else {
    situacao = 'REPROVADOOOO!!!';
}

console.log('=== SITUAÇÃO ===')
console.log(`\n\nA média do aluno foi de ${media}, neste caso você está ${situacao}`);