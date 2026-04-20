// // capturando um elemento pelo ID
// let titulo = document.getElementById("titulo1");
// console.log(titulo);

// let titulo2 = document.getElementsByClassName("titulo2");
// console.log(titulo2);

// // por tag
// let tags = document.getElementsByTagName("h1");
// console.log(tags);

// inserir texto pelo js
// let novoTitulo = document.getElementById("titulo1").innerHTML = "Olá esse titulo foi gerado pelo js"

// inserir nome digitado no prompt
// let nomeUser = document.getElementById("nome").innerHTML = prompt("Digite o seu nome");

// dependendo da resposta o elemento será inserido
// let msg = prompt("ver msg escondida? 1 para sim e 2 para não");

// if(msg == 1){
//     let novoElemento = document.createElement("h2") //Crindo elemento
//     novoElemento.innerHTML = "Olá sou um novo elemento criado pelo js" // inputando algo no elemento
//     document.body.appendChild(novoElemento); //Colocando o elemento no lugar desejado
// };

let removerNome = document.getElementById("nome");
removerNome.remove();

