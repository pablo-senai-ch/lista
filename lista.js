import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB0mlMtHX7EyO6XRsHmOYXOlO3IfSMrb9U",
  authDomain: "temperatura-12bf7.firebaseapp.com",
  projectId: "temperatura-12bf7",
  storageBucket: "temperatura-12bf7.firebasestorage.app",
  messagingSenderId: "683104737146",
  appId: "1:683104737146:web:a5b5be316885b61e9b68c3",
  measurementId: "G-PXGTVJLNSE"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- LÓGICA DE TAREFAS ---

// Função melhorada para aceitar tipo (normal ou urgente)
function addTask(manualText = null, isUrgent = false) {
  const taskInput = document.getElementById("taskInput");
  const text = manualText || taskInput.value.trim();
  
  if (text === "") return;

  const li = createTaskElement(text);
  
  if (isUrgent) {
    document.getElementById("urgentList").appendChild(li);
  } else {
    document.getElementById("taskList").appendChild(li);
  }

  // Opcional: Salvar no Firebase
  // saveTaskToFirebase(text, isUrgent);

  if (!manualText) taskInput.value = "";
  return true;
}

function createTaskElement(text) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${text}</span>
    <div>
      <button onclick="markUrgent(this)">Urgente</button>
      <button onclick="removeTask(this)">Excluir</button>
    </div>
  `;
  return li;
}

function removeTask(button) {
  button.closest("li").remove();
}

function markUrgent(button) {
  const li = button.closest("li");
  document.getElementById("urgentList").appendChild(li);
}

// --- LÓGICA DO ASSISTENTE VIRTUAL (INCREMENTADA) ---

function sendMessage() {
  const chatInput = document.getElementById("chatInput");
  const text = chatInput.value.trim();
  
  if (text === "") return;

  addChatMessage("Você: " + text, "user");
  
  setTimeout(() => {
    const response = generateResponse(text.toLowerCase());
    addChatMessage("Assistente: " + response, "bot");
  }, 600);

  chatInput.value = "";
}

function generateResponse(input) {
  // 1. Comando complexo: ADICIONAR URGENTE
  if (input.includes("urgente") && (input.includes("adicionar") || input.includes("anotar") || input.includes("coloque"))) {
    let taskName = extractTaskName(input, ["urgente", "adicionar", "anotar", "tarefa", "como", "seguinte"]);
    if (taskName) {
      addTask(taskName, true);
      return `⚠️ Prioridade máxima! Adicionei "${taskName}" à sua lista de urgências.`;
    }
  }

  // 2. Comando: ADICIONAR NORMAL
  if (input.includes("adicionar") || input.includes("anotar") || input.includes("coloque")) {
    let taskName = extractTaskName(input, ["adicionar", "anotar", "coloque", "tarefa", "uma"]);
    if (taskName) {
      addTask(taskName, false);
      return `Certinho! Já anotei "${taskName}" na sua lista principal.`;
    }
    return "O que exatamente você quer que eu anote?";
  }

  // 3. Comando: LIMPAR TUDO
  if (input.includes("limpar") || input.includes("apagar tudo")) {
    document.getElementById("taskList").innerHTML = "";
    document.getElementById("urgentList").innerHTML = "";
    return "Limpeza concluída! Suas listas estão vazias.";
  }

  // 4. Utilidades e Saudações
  if (input.includes("olá") || input.includes("oi") || input.includes("bom dia")) {
    return "Olá! Sou seu assistente. Posso anotar tarefas (normais ou urgentes) e organizar seu dia. O que faremos agora?";
  }

  if (input.includes("horas")) {
    const agora = new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'});
    return `Claro, agora são ${agora}.`;
  }

  if (input.includes("ajuda")) {
    return "Tente dizer: 'Adicionar tarefa Comprar leite' ou 'Colocar urgente Estudar para prova'.";
  }

  return "Ainda estou aprendendo, mas posso anotar tarefas para você! Tente dizer 'Adicionar...'";
}

// Função auxiliar para limpar o texto e pegar só o nome da tarefa
function extractTaskName(input, keywords) {
  let cleaned = input;
  keywords.forEach(word => {
    cleaned = cleaned.replace(word, "");
  });
  // Remove aspas e espaços extras
  return cleaned.replace(/[:"']/g, "").trim();
}

function addChatMessage(text, type) {
  const chatBox = document.getElementById("chatBox");
  const div = document.createElement("div");
  div.className = `chat-msg ${type}`;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// --- INTEGRAÇÃO FIREBASE (EXEMPLO) ---
async function saveTaskToFirebase(text, urgent) {
  try {
    await addDoc(collection(db, "tasks"), {
      description: text,
      priority: urgent ? "high" : "normal",
      date: new Date()
    });
  } catch (e) {
    console.error("Erro ao salvar: ", e);
  }
}

// Exportar
window.addTask = addTask;
window.removeTask = removeTask;
window.markUrgent = markUrgent;
window.sendMessage = sendMessage;
