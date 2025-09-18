/*Criar um usuarios.json com uma lista de usuários (nome, idade).

Usar fetch para carregar esse JSON e exibir os nomes em uma <ul>.

Exemplo: [{ "nome": "Ana", "idade": 25 }, { "nome": "João", "idade": 30 }]. */

const produtoArea = document.querySelector("#produto-area");

async function pegarUsuario() {
  const response = await fetch("usuarios.json");
  const data = await response.json();
  data.forEach((user) => {
    const li = document.createElement("li");
    const text = document.createTextNode(`${user.nome} ${user.idade}`);
    li.appendChild(text);
    produtoArea.appendChild(li);
  });
}

pegarUsuario();
