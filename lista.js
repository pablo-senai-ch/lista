import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";

// ADICIONAR
async function adicionarTarefa() {
  const input = document.getElementById("inputTarefa");
  const valor = input.value;

  if (valor === "") return;

  await addDoc(collection(db, "tarefas"), {
    titulo: valor
  });

  input.value = "";
  listarTarefas();
}

// LISTAR
async function listarTarefas() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  const dados = await getDocs(collection(db, "tarefas"));

  dados.forEach((docItem) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="tarefa-texto">${docItem.data().titulo}</span>
      <div>
        <button class="btn-concluir" onclick="concluirTarefa(this)">✔</button>
        <button class="btn-deletar" onclick="deletarTarefa('${docItem.id}')">X</button>
      </div>
    `;

    lista.appendChild(li);
  });
}

// DELETAR
async function deletarTarefa(id) {
  await deleteDoc(doc(db, "tarefas", id));
  listarTarefas();
}

// CONCLUIR (visual)
function concluirTarefa(botao) {
  const texto = botao.parentElement.parentElement.querySelector(".tarefa-texto");
  texto.classList.toggle("concluida");
}

// GLOBAL
window.adicionarTarefa = adicionarTarefa;
window.deletarTarefa = deletarTarefa;
window.concluirTarefa = concluirTarefa;

// INICIAR
listarTarefas();