//Exercício 1
let botao1 = document.getElementById("btnClique");
botao1.addEventListener("click", function () {
    alert("O botão foi pressionado.");
});

//Exercício 2
let paragrafo = document.getElementById("texto");
botao1.addEventListener("click", function () {
    let novaMensagemp =  ("Nova mensagem alterada com sucesso!"); 
    paragrafo.textContent = novaMensagemp;
});

//Exercício 3
let botao2 = document.getElementById("btnMostrar");
let input = document.getElementById("inputNome");
botao2.addEventListener("click", function () {
    alert("O nome digitado foi: " + input.value);
});

//Exercício 4
let botao3 = document.getElementById("btnAdicionar");
let lista = document.getElementById("lista");

botao3.addEventListener("click", function () {
    let li = document.createElement("li");
    li.textContent = "Novo elemento.";
    lista.appendChild(li);
});

//Exercício 5
let botao4 = document.getElementById("btnCor");
let div1 = document.getElementById("caixa"); 

botao4.addEventListener("click", function () {
    div1.style.backgroundColor = "navy";
});

//Exercício 6
let coratual = false;
botao4.addEventListener("click", function () {
    coratual = !coratual;
    if (coratual) {
        botao4.style.backgroundColor = "blue";
    } else {
        botao4.style.backgroundColor = "brown";
    }
});

//Exercício 7
let cont = 0;
botao1.addEventListener("click", function () {
    cont ++;
    console.log("Cliques: " + cont);
});

//Exercicio 8
let botao5 = document.getElementById("btnRemover");
botao5.addEventListener("dblclick", function () {
    let ultimoFilho = lista.lastElementChild;
    lista.removeChild(ultimoFilho);
});