const frase_1 = 'Deus é meu refúgio e fortaleza'
const frase_2 = 'é bom, é muito bom , é sempre bom ter JESUS no coração'
const frase_3 = "     era uma vez um gordinho e um piaba      "
const palavra = 'jesus é fiél'
console.log(frase_1)
console.log(frase_2)



//-----------------------------------------------------
// 1°- Contar caracteres
// crie uma função que receba uma string e retorne o número de caracteres.
function contarCaracteres(str) {
    console.log(frase_1.length)
}
 console.log(contarCaracteres())
//-----------------------------------------------------



//-----------------------------------------------------
// 2°- CONVERTER PARA MAIÚSCULA
// crie uma função que receba uma string e retorne a mesma em letra maiúscula

function letraMaiuscul(){
    console.log( palavra.charAt(0).toLocaleUpperCase() + palavra.slice(1))
}
letraMaiuscul()
//-----------------------------------------------------



//-----------------------------------------------------
// 3°- VERIFICAR SE CONTÉM PALAVRA
// verifique se uma string contém uma determinada palavra.


function verificaPalavra(){
    return frase_3.includes('')
}
    console.log(verificaPalavra())
//-----------------------------------------------------



//-----------------------------------------------------
// 4°- INVERTER UMA STRING
// crie uma função que inverta os caracteres de uma string.
    function invertString (){
        return palavra.split('').reverse().join('')
    }
    console.log(invertString())
//-----------------------------------------------------




//-----------------------------------------------------
// 5°- CAPITALIZAR PRIMEIRA LETRA
// crie uma função que deixe a primeira letra em maiúscula e o resto em minúscula.
    function capitalizeString(){
        const cp = palavra.charAt(0).toLocaleUpperCase() + palavra.slice(1)
        return cp
    }
    console.log(capitalizeString())
//-----------------------------------------------------
 

//-----------------------------------------------------
 // 6°- REMOVER ESPAÇOS EM BRANCO
 // remova todos espaços de um

function removeEspacoBranco(){
  return frase_3.trimEnd().trimStart()}
console.log(removeEspacoBranco())
console.log('------------------------------')

