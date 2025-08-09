import prompt from 'prompt-sync'
const ler = prompt();

console.log('=== PROGRAMA PAR E ÍMPAR ===');

console.log('Informe um número:');
let num = Number(ler());

let res = 'Ímpar';

/* OUTRO EXEMPLO
switch (num) {
    case 2:
    case 4:
    case 6:
    case 8:
    case 10:
        state = 'Número par';
        break;
    case 1:
    case 3:
    case 5:
    case 7:
    case 9:
        state = 'Número Impar';
        break;
}
*/

if (num % 2 == 0) {
    res = 'Par';
}

console.log('=== MENSAGEM ===')
console.log(res)