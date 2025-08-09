import prompt from 'prompt-sync';
const ler = prompt();


console.log('== PROGRAMA DE METADE ==');

console.log('\nInsira um número:');
let num = Number(ler());

let metade = num / 2;

console.log(`\nA metade de ${num} é igual a: ${metade}.`);