let pessoas = [];
let indiceEditar = -1;

window.onload = function () {
    this.document.getElementById("nome").focus();
}

document.getElementById("cadastrar").addEventListener('click', function () {
    let valorNome = document.getElementById("nome").value;

    if (valorNome === "") {
        alert("Digite um nome!");
        return;
    }

    if (indiceEditar === -1) {
        pessoas.push(valorNome); //cadastra
        document.getElementById("nome").value = "";
    } else {
        pessoas[indiceEditar] = valorNome;
        indiceEditar = -1; 
    }

    alert("Pessoa cadastrada!");
    listar();
}); 

function listar(){
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    pessoas.forEach((item,index)=>{
        lista.innerHTML +=`
        <li>${item}
            <button onclick="editar(${index})">Editar</button>
        </li>
        `;
    });
}

function editar(index){
    document.getElementById("nome").value = pessoas[index];
    indiceEditar = index
}
