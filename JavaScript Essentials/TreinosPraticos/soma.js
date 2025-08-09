import prompt from 'prompt-sync';
const ler = prompt();

console.log('== PROGRAMA SOMA DE DOIS NÚMEROS');

// coleta de dados
console.log('\nInsira o primeiro número:');
let num1 = Number(ler());
console.log('\nInsira o segundo número:');
let num2 = Number(ler());

// processamento dos dados
let soma = num1 + num2;

// saída de dados
console.log(`\nA soma entre o número ${num1} e o número ${num2} é igual a: ${soma}.`);