import prompt from 'prompt-sync';
const ler = prompt();

console.log('== PROGRAMA ÁREA QUADRADO ==');

console.log('\nInsira o valor do lado do quadrado (em cm):');
let lado = Number(ler());

let area = lado * lado;

console.log(`\nA área do quadrado corresponde a: ${area} cm².`);