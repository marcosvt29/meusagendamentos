const modal = document.getElementById("modal");
const btnNovo = document.getElementById("btnNovo");
const btnSalvar = document.getElementById("btnSalvar");
const closeBtn = document.querySelector(".close-btn");
const container = document.getElementById("agendamentosContainer");
const btnPDF = document.getElementById("btnPDF");

let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];

// Atualiza os cards na tela
function atualizarAgendamentos() {
  container.innerHTML = "";
  if (agendamentos.length === 0) {
    container.innerHTML = "<p style='opacity:0.7;'>Nenhum agendamento ainda...</p>";
    return;
  }

  agendamentos.forEach((a, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <strong>${a.nome}</strong>
      <small>${a.data} às ${a.hora}</small>
      <p>${a.obs || ""}</p>
      <div class="card-buttons">
        <button class="btn-primary" onclick="editar(${i})">Editar</button>
        <button class="btn-danger" onclick="remover(${i})">Excluir</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// Abrir modal
btnNovo.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

// Salvar novo agendamento
btnSalvar.onclick = () => {
  const nome = document.getElementById("nome").value.trim();
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;
  const obs = document.getElementById("obs").value.trim();

  if (!nome || !data || !hora) {
    alert("Preencha todos os campos obrigatórios!");
    return;
  }

  agendamentos.push({ nome, data, hora, obs });
  localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
  atualizarAgendamentos();

  // Limpa e fecha
  document.getElementById("nome").value = "";
  document.getElementById("data").value = "";
  document.getElementById("hora").value = "";
  document.getElementById("obs").value = "";
  modal.style.display = "none";
};

// Editar
function editar(i) {
  const a = agendamentos[i];
  document.getElementById("nome").value = a.nome;
  document.getElementById("data").value = a.data;
  document.getElementById("hora").value = a.hora;
  document.getElementById("obs").value = a.obs;
  modal.style.display = "flex";

  btnSalvar.onclick = () => {
    a.nome = document.getElementById("nome").value.trim();
    a.data = document.getElementById("data").value;
    a.hora = document.getElementById("hora").value;
    a.obs = document.getElementById("obs").value.trim();
    localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
    atualizarAgendamentos();
    modal.style.display = "none";
  };
}

// Remover
function remover(i) {
  if (confirm("Deseja realmente excluir este agendamento?")) {
    agendamentos.splice(i, 1);
    localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
    atualizarAgendamentos();
  }
}

// Exportar PDF
btnPDF.onclick = () => {
  import("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js").then(jsPDF => {
    const { jsPDF: JSPDF } = jsPDF;
    const doc = new JSPDF();
    doc.setFontSize(14);
    doc.text("Lista de Agendamentos", 14, 16);

    let y = 30;
    agendamentos.forEach((a, i) => {
      doc.text(`${i + 1}. ${a.nome} - ${a.data} ${a.hora}`, 14, y);
      if (a.obs) doc.text(`Obs: ${a.obs}`, 14, y + 6);
      y += 14;
    });

    doc.save("agendamentos.pdf");
  });
};

// Inicializa
atualizarAgendamentos();
