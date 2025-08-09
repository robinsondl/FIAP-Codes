import prompt from 'prompt-sync';
const ler = prompt();

console.log('== PROGRAMA ÁREA DO TRIÂNGULO ==');

console.log('\nInsira o valor da altura do triângulo (em cm): ');
let altura = Number(ler());

console.log('\nInsira o valor da base do triângulo (em cm): ');
let base = Number(ler());

let area = (base * altura) / 2;

console.log(`\nA área de um triângulo corresponde a: ${area} cm².`);