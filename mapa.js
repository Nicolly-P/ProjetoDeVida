const painelAjuda = document.getElementById("painel-ajuda");
const abrirAjuda = document.getElementById("abrir-ajuda");
const fecharAjuda = document.getElementById("fechar-ajuda");

abrirAjuda.addEventListener("click", () => {
  painelAjuda.classList.add("aberta");
  painelAjuda.setAttribute("aria-hidden", "false");
});

fecharAjuda.addEventListener("click", fecharPainel);
painelAjuda.addEventListener("click", (evento) => {
  if (evento.target === painelAjuda) fecharPainel();
});

function fecharPainel() {
  painelAjuda.classList.remove("aberta");
  painelAjuda.setAttribute("aria-hidden", "true");
}

// Ordem oficial de desbloqueio do jogo.
const sequenciaIlhas = ["enem", "sisu", "prouni", "vestibular", "pss", "parana"];
const chaveProgresso = "arquipelagoIlhasConcluidas";

function lerIlhasConcluidas() {
  try {
    const dados = JSON.parse(localStorage.getItem(chaveProgresso)) || [];
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

const concluidas = lerIlhasConcluidas();
const indiceLiberado = sequenciaIlhas.findIndex(ilha => !concluidas.includes(ilha));
const ilhasLiberadas = indiceLiberado === -1
  ? sequenciaIlhas
  : sequenciaIlhas.slice(0, indiceLiberado + 1);

document.querySelectorAll(".area-ilha[data-ilha]").forEach((link) => {
  const nomeIlha = link.dataset.ilha;
  const liberada = ilhasLiberadas.includes(nomeIlha);

  if (liberada) {
    link.classList.remove("bloqueada");
    link.href = `fase.html?ilha=${nomeIlha}`;
    link.setAttribute("aria-label", `Entrar na ilha ${nomeIlha}`);
    const cadeado = link.querySelector(".cadeado");
    if (cadeado) cadeado.remove();
  } else {
    link.classList.add("bloqueada");
    link.href = "#";
    link.setAttribute("aria-label", `Ilha ${nomeIlha} bloqueada. Conclua as ilhas anteriores.`);
    link.addEventListener("click", (evento) => {
      evento.preventDefault();
    });
  }
});
