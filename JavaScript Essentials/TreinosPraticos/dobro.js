import prompt from 'prompt-sync';
const ler = prompt();

console.log('== PROGRAMA DOBRO ==');

console.log('\nInsira um número: ');
let num = Number(ler());

let dobro = num * 2;

console.log(`\nO dobro de ${num} é: ${dobro}.`);

