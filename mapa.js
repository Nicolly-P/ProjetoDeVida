
const painelAjuda = document.getElementById("painel-ajuda");
const abrirAjuda = document.getElementById("abrir-ajuda");
const fecharAjuda = document.getElementById("fechar-ajuda");

// =========================================
// PAINEL DE AJUDA
// =========================================

abrirAjuda.addEventListener("click", () => {
  painelAjuda.classList.add("aberta");
  painelAjuda.setAttribute("aria-hidden", "false");
});

fecharAjuda.addEventListener("click", fecharPainel);

painelAjuda.addEventListener("click", (evento) => {
  if (evento.target === painelAjuda) {
    fecharPainel();
  }
});

function fecharPainel() {
  painelAjuda.classList.remove("aberta");
  painelAjuda.setAttribute("aria-hidden", "true");
}


// =========================================
// SISTEMA DE DESBLOQUEIO DAS ILHAS
// =========================================

// Ordem oficial de desbloqueio.
const sequenciaIlhas = [
  "enem",
  "sisu",
  "prouni",
  "vestibular",
  "pss",
  "parana"
];

const chaveProgresso = "arquipelagoIlhasConcluidas";


// =========================================
// LER ILHAS CONCLUÍDAS
// =========================================

function lerIlhasConcluidas() {
  try {
    // IMPORTANTE: precisa ser sessionStorage,
    // igual ao utilizado no arquivo fase.js.
    const dados = JSON.parse(
      sessionStorage.getItem(chaveProgresso)
    ) || [];

    return Array.isArray(dados) ? dados : [];

  } catch {
    return [];
  }
}


// =========================================
// IDENTIFICAR ILHAS LIBERADAS
// =========================================

const concluidas = lerIlhasConcluidas();

const indiceLiberado = sequenciaIlhas.findIndex(
  ilha => !concluidas.includes(ilha)
);

// Libera todas as ilhas concluídas e a próxima da sequência.
const ilhasLiberadas = indiceLiberado === -1
  ? sequenciaIlhas
  : sequenciaIlhas.slice(0, indiceLiberado + 1);


// =========================================
// ATUALIZAR CLIQUES E CADEADOS
// =========================================

document.querySelectorAll(".area-ilha[data-ilha]").forEach((link) => {

  const nomeIlha = link.dataset.ilha;

  const liberada = ilhasLiberadas.includes(nomeIlha);

  const cadeado = link.querySelector(".cadeado");

  if (liberada) {

    // Remove o bloqueio.
    link.classList.remove("bloqueada");

    // Define o endereço correto da fase.
    link.href = `fase.html?ilha=${nomeIlha}`;

    link.setAttribute(
      "aria-label",
      `Entrar na ilha ${nomeIlha}`
    );

    // Remove o cadeado visual.
    if (cadeado) {
      cadeado.remove();
    }

  } else {

    // Mantém a ilha bloqueada.
    link.classList.add("bloqueada");

    link.href = "#";

    link.setAttribute(
      "aria-label",
      `Ilha ${nomeIlha} bloqueada. Conclua as ilhas anteriores.`
    );

    // Impede a entrada na ilha.
    link.onclick = (evento) => {
      evento.preventDefault();
    };

  }

});
