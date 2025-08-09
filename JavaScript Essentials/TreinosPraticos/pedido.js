import prompt from 'prompt-sync';
const ler = prompt();

console.log('== PEDIDO AÇAITERIA ==');

console.log('\n------------------------------');
console.log(`\Esses são as opções de açaí:
    Pequeno: 13R$
    Médio: 15R$
    Grande: 17.5R$`);
console.log('------------------------------');

console.log(`\nInforme a quantidade do tamanho pequeno: `);
let qtdPequeno = Number(ler());

console.log(`\nInforme a quantidade do tamanho médio: `);
let qtdMedio = Number(ler());

console.log(`\nInforme a quantidade do tamanho grande: `);
let qtdGrande = Number(ler());

let total = (qtdPequeno * 13) + (qtdMedio * 15) + (qtdGrande * 17.5);


console.log(`\nVocê solicitou ${qtdPequeno} do pequeno, ${qtdMedio} do médio e ${qtdGrande} do grande.`);
console.log(`O total a pagar é de: --> R$ ${total} <--`);