
let opcao = 10;

switch (opcao) {
    case 1:
        console.log('Viagem!');
        break;

    case 2:
        console.log('Carro!');
        break;

    case 10:
        console.log('Roupa!');
        break;

    default:
        console.log('Sem opção!');
        break;
}


let cor = 'vermelho';

switch (cor) {
    case 'azul':
        console.log('Cor primária!');
        break;

    case 'amarelo':
        console.log('Cor primária!');
        break;

    case 'vermelho':
        console.log('Cor primária!');
        break;

    default:
        console.log('Não é cor primária!');
        break;
}

let numero = 0;

switch (numero) {

    case 3:
    case 7:
    case 10:
        console.log('Achou o número!');
        break;

    default:
        console.log('Número não localizado!');
        break;
}