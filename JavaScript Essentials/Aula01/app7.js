import prompt from 'prompt-sync';
const ler = prompt();

// 1° COLETA DE DADOS 
// - QUANTAS INFORMAÇÕES EU PRECISO PEDIR P/ USUÁRIO
// - QUAIS INFORMAÇÕES EU PRECISO PEDIR P/ USUÁRIO
console.log('== PROGRAMA DO DOBRO ==');

console.log('\nInforme um número');
let num = Number(ler());

// 2° PROCESSAMENTO
// - RESOLVER A RESPOSTA DO ALGORITMO
// - QUAL É A SEQUÊNCIA DE CÁLCULOS QUE DEVE SER FEITA A PATIR DA COLETA DE DADOS
let dobro = num * 2;

// 3° SAÍDA DE DADOS
// - APRESENTA A RESPOSTA DO ALGORITMO PARA O USUÁRIO
console.log('\nO dobro é: ' + dobro);