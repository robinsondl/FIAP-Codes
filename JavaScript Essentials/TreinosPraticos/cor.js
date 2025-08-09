import prompt from 'prompt-sync'
const ler = prompt();

console.log('=== PROGRAMA COMBINANDO CORES ===');

console.log('Informe uma cor primária:');
let cor1 = ler().toLocaleLowerCase();

console.log('Informe outra cor primária:');
let cor2 = ler().toLocaleLowerCase();

let corResultante = '';

if (cor1 === 'amarelo' && cor2 === 'azul' || cor1 === 'azul' && cor2 === 'amarelo') {
    corResultante = 'verde';
}

else if (cor1 === 'amarelo' && cor2 === 'vermelho' || cor1 === 'vermelho' && cor2 === 'amarelo') {
    corResultante = 'laranja';
}

else if (cor1 === 'azul' && cor2 === 'vermelho' || cor1 === 'vermelho' && cor2 === 'azul') {
    corResultante = 'roxo';
}

else {
    if (cor1 || cor2 != 'azul' || 'amarelo' || 'vermelho') {
        corResultante = 'Uma das cores inseridas não é primária!';
    }
}

console.log(corResultante);