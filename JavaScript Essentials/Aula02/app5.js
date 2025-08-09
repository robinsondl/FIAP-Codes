import prompt from 'prompt-sync';
const ler = prompt();

console.log('== PROGRAMA DA COR PRIMÁRIA ==');

console.log('\nInforme uma cor:');
let cor = ler();

let ifPrimaria = cor == 'azul' || cor == 'amarelo' || cor == 'vermelho';

console.log(`\nA cor ${cor} é primária??? ${ifPrimaria}!`);