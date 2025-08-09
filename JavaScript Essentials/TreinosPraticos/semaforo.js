import prompt from 'prompt-sync'
const ler = prompt();

console.log('=== PROGRAMA DO SEMÁFORA ===');

console.log('Informe a cor do semáforo: ');
let cor = ler();

let state = '';

if (cor === 'amarelo') {
    state = 'Espere';
}
else if (cor === 'verde') {
    state = 'Ande';
}
else if (cor === 'vermelho') {
    state = 'Pare';
}
else {
    state = 'Insira uma opção válida!';
}

console.log('\n=== MENSAGEM ===');
console.log(state);