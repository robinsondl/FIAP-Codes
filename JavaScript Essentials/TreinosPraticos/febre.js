import prompt from 'prompt-sync'
const ler = prompt();

console.log('=== PROGRAMA DA FEBRE ===');

console.log('Insira a sua temperatura:');
let tempUser = Number(ler());

let situacao = '';

if (tempUser >= 37.5) {
    situacao = 'Febre';
}
else {
    situacao = 'Frescura';
}

console.log(`Situação após avaliar a temperatura: ${situacao}.`);