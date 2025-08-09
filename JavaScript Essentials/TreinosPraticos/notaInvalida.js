import prompt from 'prompt-sync'
const ler = prompt();

console.log('=== PROGRAMA NOTA INVÁLIDA ===');

console.log('Informe a nota:');
let nota = Number(ler());

// if que é expressão => if ternário
let state = (nota >= 0 && nota <= 10)
    ? 'Nota Válida' // ? ==> if
    : 'Nota inválida'; // : ==> else if


// if é um comando!!!!!
/* 
let state = 'Nota inválida';

if (nota >= 0 && nota <= 10) {
    state = 'Nota válida'
} 
*/


console.log(state);