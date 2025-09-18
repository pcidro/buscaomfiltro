/*Criar um produtos.json com lista de produtos (nome, preço, categoria).

Exibir todos na tela.

Adicionar um <input> para pesquisar: quando o usuário digitar, filtrar os produtos (ex: só os que têm "camisa" no nome).

*/

const produtoArea = document.querySelector("#produto-area");
const input = document.getElementById("input");
let produtosData = [];

async function pegarProduto() {
  const response = await fetch("produtos.json");
  const data = await response.json();
  produtosData = data;
  renderProduto(produtosData);
}

function renderProduto(lista) {
  produtoArea.innerHTML = "";
  lista.forEach((produto) => {
    const li = document.createElement("li");
    const text = document.createTextNode(`${produto.nome} ${produto.preco}`);
    li.appendChild(text);
    produtoArea.appendChild(li);
  });
}

pegarProduto();

input.addEventListener("input", filtrarProduto);

function filtrarProduto() {
  const inputValue = input.value.toLowerCase();
  const filtrados = produtosData.filter((produto) => {
    return produto.nome.toLowerCase().includes(inputValue);
  });
  renderProduto(filtrados);
}
