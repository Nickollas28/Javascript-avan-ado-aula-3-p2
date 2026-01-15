const input = document.getElementById("nomeConvidado");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("listaConvidados");
const total = document.getElementById("total");

const convidados = [];

const atualizarLista = () => {
  lista.innerHTML = "";

  convidados
    .sort((a, b) => a.localeCompare(b))
    .forEach(nome => {
      const li = document.createElement("li");
      li.textContent = nome;
      lista.appendChild(li);
    });

  total.textContent = `Total de convidados: ${convidados.length}`;
};

const adicionarConvidado = () => {
  const nome = input.value.trim();

  if (nome === "") return;

  convidados.push(nome);
  atualizarLista();
  input.value = "";
};

botao.addEventListener("click", adicionarConvidado);
