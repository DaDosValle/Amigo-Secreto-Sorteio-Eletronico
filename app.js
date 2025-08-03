// Vamos lá!
// Global ---------------------------------------------------------------------
alert('Clique em Ok para iniciar');
let amigo = document.querySelector("input")?.value;
let listaDeAmigos = [];
let sorteioConcluido = false;

//-------------------------------------------------------------------------------

//funcoes --------------------------------------------------------------------

function adicionarAmigo() {
    let amigo = document.getElementById("amigo").value;
        
    if (amigo.trim()) {
        listaDeAmigos.push(amigo);
        document.getElementById("amigo").value = "";
        exibirAmigosNaTela();
    } else {
        alert("Opa! Por favor, insira um nome");
    }
}

function exibirAmigosNaTela() {
let ul = document.getElementById("listaAmigos");
ul.innerHTML = "";
for (let amigo of listaDeAmigos) {
let li = document.createElement("li");
li.textContent = amigo;
ul.appendChild(li);
}

}


function sortearAmigo() {
    if (listaDeAmigos.length === 0) {
        alert("Adicione amigos antes de sortear!");
        return;
    }

let acessarAmigo = Math.floor(Math.random() * listaDeAmigos.length);
let amigoSorteado = listaDeAmigos[acessarAmigo];

document.getElementById("resultado").innerHTML = `<li>${amigoSorteado}</li>`;
sorteioConcluido = true;

setTimeout(() => {
let confirmar = confirm("Deseja reinicializar o sorteio?");
    if (confirmar) {
        zerarLista();
    }
}, 100);

}

function zerarLista() {
listaDeAmigos = [];
document.getElementById("amigo").value = "";
document.getElementById("listaAmigos").innerHTML = "";
document.getElementById("resultado").innerHTML = "";
sorteioConcluido = false;
}