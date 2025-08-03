# 🎁 Amigo Secreto - Sorteio Eletrônico  
Um mini app divertido e simples para organizar seu sorteio de amigo secreto com mais praticidade e zero papelzinho!

---

## 🎥 Prévia do Projeto

<img src="https://github.com/DaDosValle/Imagens/blob/main/Imagem%20do%20amigo%20secreto.png" alt="Demonstração do App Amigo Secreto" width="600"/>



---

## 🚀 Tecnologia utilizada:

- HTML5  
- CSS3  
- JavaScript (vanilla)  
- DOM Manipulation

---

## 🧭 O que você vai encontrar neste repositório (índice):

- `index.html` – Estrutura principal da página  
- `style.css` – Estilização visual  
- `script.js` – Lógica do sorteio e funcionalidades  
- `README.md` – Documentação do projeto

---

### 📌 Status Atual do Projeto

![Badge em Desenvolvimento](http://img.shields.io/static/v1?label=STATUS&message=EM%20DESENVOLVIMENTO&color=GREEN&style=for-the-badge)

---

## 🧠 Contexto:

Criado com a intenção de facilitar sorteios de amigo secreto entre amigos, família ou colegas de trabalho, este projeto permite adicionar nomes, sortear aleatoriamente um participante e reiniciar a lista de forma simples e dinâmica. Ideal para quem quer praticar JavaScript e DOM de forma leve e útil.

---

## ⚙️ Funcionalidades:

- ✅ Adicionar participantes à lista  
- ✅ Exibir participantes adicionados  
- ✅ Sortear um amigo secreto aleatoriamente  
- ✅ Mostrar o resultado do sorteio na tela  
- ✅ Perguntar ao usuário se deseja reiniciar o sorteio  
- ✅ Resetar lista e interface para um novo sorteio

---

## 🧩 Código JavaScript Principal:

```javascript
// Vamos lá!
// Global ---------------------------------------------------------------------
alert('Clique em Ok para iniciar');
let amigo = document.querySelector("input")?.value;
let listaDeAmigos = [];
let sorteioConcluido = false;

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
```

## Contatos:
- Que tal um oi?
Chame em uma das minhas redes — estou sempre aberto a trocar ideias, aprender e expandir o networking 👋

<div> <a href="https://discord.com/channels/@me/1401426799661027420" target="_blank"> <img loading="lazy" src="https://img.shields.io/badge/Discord-%235865F2.svg?style=for-the-badge&logo=discord&logoColor=white"> </a> <a href="mailto:fsf.dovalle@gmail.com" target="_blank"> <img loading="lazy" src="https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white"> </a> <a href="https://www.linkedin.com/in/fernando-m-do-valle-b653a7349/" target="_blank"> <img loading="lazy" src="https://img.shields.io/badge/-LinkedIn-%230077B5?style=for-the-badge&logo=linkedin&logoColor=white"> </a> </div> ```
