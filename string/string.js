const frase = " benício é muito levado e imita tudo que seu irmão enzo faz";

const testefrase = frase.charAt(2);

const testefrase1 = frase.charAt(3);

const testefrase2 = frase.charCodeAt(4);

const testefrase3 = frase.codePointAt(5, 6);

const testefrase4 = frase.endsWith("z");
const testefrase5 = frase.includes("pai");
const testefrase6 = frase.indexOf("enzo");
const testefrase7 = frase.lastIndexOf("faz");

console.log(testefrase + " 0");
console.log(testefrase1 + " 1");
console.log(testefrase2 + " 2");
console.log(testefrase3 + " 3");
console.log(testefrase4 + " 4");
console.log(testefrase5 + " 5");
console.log(testefrase6 + " 6");
console.log(testefrase7 + " 7");

const txt = document.getElementById("txt");
console.log(txt);

function encontrarPosicaoNome() {
  console.log("teste" + testefrase);
}

encontrarPosicaoNome();
