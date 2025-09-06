import {AbrigoAnimais} from "./desafio-stefaniaszz-2025/abrigo-animais";

const abrigo = new AbrigoAnimais();

//caso válido simples
console.log(abrigo.encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo'));
//SAIDA ESPERADA:
//{list: ['Fofo - abrigo', 'Rex - pessoa 1']}


//caso animal inválido
console.log(abrigo.encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu'));
//saida esperada:
//{erro: 'Animal Inválido'}


//caso brinquedo inválido
console.log(abrigo.encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Rex'));
//saida esperada:
//{erro: 'Brinquedo Inválido'} (se houver duplicado ou inválido)


//caso limite de 3animais por pessoa
console.log(abrigo.encontraPessoas(
    'RATO,BOLA,CAIXA,NOVELO,LASER',
    'RATO,NOVELO,CAIXA,LASER,BOLA',
    'Rex,Bola,Bebe,Zero,Mimi'
));
//saida esperada:
// Cada pessoa só pode levar até 3 animais; o restante vai para o abrigo


//caso loco(jabuti) que exige companhia
console.log(abrigo.encontraPessoas(
    'SKATE,RATO',
    'SAKETE,RATO',
    'Loco,Rex'
));
//saida esperada:
//{lista: ['Loco - pessoa 1', 'Rex - pessoa 1']} ou similar


//caso gato exige sequencia exata
console.log(abrigo.encontraPessoas(
    'BOLA,LASER',
    'LASER,BOLA',
    'Mimi'
));
//saida esperada:
//{lista: ['Mimi - pessoa 1']}


//todos os casos junto
console.log(abrigo.encontraPessoas(
    'RATO,BOLA,CAIXA,LASER',
    'RATO,NOVELO,BOLA,LASER',
    'Rex,Mimi,Fofo,Bebe,Loco'
));
//avalia todas as regras juntas