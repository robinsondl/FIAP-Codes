/* 
*************************************************************************************************
---- FORMA SIMPLES SÓ COM IF ----
if (a == 15) {
    console.log('Oi!');
}
*************************************************************************************************
---- FORMA SIMPLES COM IF E ELSE ----
let a = 10;

if (a == 15) {
    console.log('Oi!');
}
else {
    console.log('Xau!!');
}
*************************************************************************************************
---- FORMA COMPLETO COM IF, ELSE IF E ELSE ----
if (a > 5) {
    console.log('Oi 1');
}
else if (a > 6) {
    console.log('Oi 2');
}
else {
    console.log('Xau');
}
*************************************************************************************************
---- FORMA IF CONSECUTIVO: É ENTENDIDO COMO 2 IF'S DIFERENTES SEGUIDOS UM APÓS O OUTRO ----
let b = 10;
if (b > 5) {
    console.log('Oi!');
}
if (b > 3) {
    console.log('Oi 2');
}
*************************************************************************************************
---- FORMA IF DENTRO DE OUTRO IF OU ELSE ----
if (a < 5) {
    if (a < 6) {
        console.log('A');
    }
    else {
        console.log('B');
    }
}
else {
    if (a < 3) {
        console.log('C');
    }
    else {
        console.log('D');
    }
}
*************************************************************************************************    
*/

let a = 10;

if (a == 15) {
    console.log('Oi!');
}

else {
    console.log('Xau!!');
}


if (a > 5) {
    console.log('Oi 1');
}

else if (a > 6) {
    console.log('Oi 2');
}

else {
    console.log('Xau');
}

if (a > 4) {
    console.log('Ooooi');
}

if (a > 5) {
    console.log('Xaaau');
}

if (a < 5) {
    if (a < 6) {
        console.log('A');
    }
    else {
        console.log('B');
    }
}
else {
    if (a < 3) {
        console.log('C');
    }
    else {
        console.log('D');
    }
}
