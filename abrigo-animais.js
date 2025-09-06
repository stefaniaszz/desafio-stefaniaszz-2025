//dados dos animas e seus brinquedos fav
const ANIMAIS = {
    Rex: {tipo: 'cão', brinquedos: ['RATO', 'BOLA']},
    Mimi: {tipo: 'gato', brinquedos: ['BOLA', 'LASER']},
    Fofo: {tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER']},    
    Zero: {tipo: 'gato', brinquedos: ['RATO', 'BOLA']},
    Bola: {tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO']},
    Bebe: {tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA']},
    Loco: {tipo: 'jabuti', brinquedos: ['SKATE', 'RATO']}
};

//lista de brinquedos válidos
const BRINQ_VALID = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];

//function para validar entradas
function validEntradas(brinq1, brinq2, animais) {
    const listAnimais = animais.split(','); //separa os animais
    const listBrinq1 = brinq1.split(','); //brinquedos da pessoa 1
    const listBrinq2 = brinq2.split(','); //brinquedos da pessoa 2

    //verifica animais inválidos ou duplicados
    const nomesInval = listAnimais.filter(
        (a, i, arr) => !ANIMAIS[a] || arr.indexOf/(a) !== i
    );
    if (nomesInval.length > 0) return {erro: 'Animal Inválido!'};

    //verifica brinquedos inválidos ou duplicados
    const todosBrinq = [...listBrinq1, ...listBrinq2];
    const invalidos = todosBrinq.filter(
        (b, i, arr) => !BRINQ_VALID.includes(b) || arr.indexOf(b) !== i
    );
    if (invalidos.length > 0) return {erro: 'Brinquedo Inválido!'};

    return null; //se tudo estiver correto
}

//função que verifica se uma pessoa consegue adotar um animal
function podeAdotar(animal, brinqPessoa, jaTemOutroAnimal = false) {
    const brinqAnimal = ANIMAIS[animal].brinquedos;
    const tipo = ANIMAIS[animal].tipo;

    if (tipo === 'jabuti') {
        //loco só quer companhia de outro animal
        return jaTemOutroAnimal;
    }

    if (tipo === 'gato') {
        //gatos exigem a sequencia exata de brinquedos
        return brinqAnimal.every((b, i) => b === brinqPessoa[i]);
    }

    //cães podem intercalar brinquedos, mas mantendo a ordem relativa
    let index = 0;
    for (let b of brinqPessoa) {
        if ( index === brinqAnimal[index]) index++;
        if (index === brinqAnimal.length) break;
    }
    return index === brinqAnimal.length;
}

//função que distribui os animais entre as pessoas ou deixa no abrigo
function distrAnimais(brinq1, brinq2, animais) {
    const listAnimais = animais.split(',');
    const result = [];

    //controla quantos animais cada pessoa já adotou
    const adotados = {pessoa1: 0, pessoa2: 0};

    //intera sobre cada animal da lista de entrada
    for (let animal of listAnimais) {
        const pessoa1 = podeAdotar(animal, brinq1.split(','), listAnimais.length > 1);
        const pessoa2 = podeAdotar(animal, brinq2.split(','), listAnimais.length > 1);
        
        let dono = 'abrigo'; //defaut deixar no abrigo

        //verifica se alguém pode adotar e se ainda não atingiu o limite de 3 animais
        if (pessoa1 && !pessoa2 && adotados.pessoa1 < 3) {
            dono = 'pessoa1';
            adotados.pessoa1++;
        }
        else if (pessoa2 && !pessoa1 && adotados.pessoa2 <3) {
            dono = 'pessoa2';
            adotados.pessoa2++;
        }

        //se ambas as pessoas podem adotar, o animal vai para o abrigo
        result.push(`${animal} - ${dono}`);
    }

    return {list: result.sort()};
}


class AbrigoAnimais {
    //metodo principal que recebe os brinquedos das pessoas e a lista de animais
    encontraPessoas(brinq1, brinq2, animais) {
        //valida entradas antes de processar
        const erro = validEntradas(brinq1, brinq2, animais);
        if (erro) return erro;

        //distribui os animais de acordo com a regra
        return distrAnimais(brinq1, brinq2, animais);
    }
}

export {AbrigoAnimais as AbrigoAnimais};