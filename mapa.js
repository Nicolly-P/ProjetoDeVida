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
