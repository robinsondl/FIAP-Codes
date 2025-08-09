import propt from 'prompt-sync'
const ler = propt();

console.log('Escolha seu presente: ');
console.log('1. Viagem para o exterior');
console.log('2. Um carro popular 0KM');
console.log('3. Uma troca de guarda-roupa completa');
console.log('4. Emprego como Dev');

let escolha = Number(ler());

// SEMPRE APRESENTADO
console.log('Sua escolha foi feita...próximo passo:');

// SE [escolha] = 1
if (escolha === 1) {
    console.log('Sensacional, bora viajar!');
}
// SENÃO [escolha] = 2

else if (escolha === 2) {
    console.log('Adeuss transporte público!');
}

// SENÃO [escolha] = 3
else if (escolha === 3) {
    console.log('Finalmente ostentação!');
}

// SENÃO [escolha] = 4
else if (escolha === 4) {
    console.log('Estudar para ficar Senior!');
}

else {
    console.log('OPÇÃO INVÁLIDA!')
}

// SEMPRE APRESENTADO
console.log('---FIM---');