// ========================
// CONFIGURAÇÃO DO WHATSAPP
// ========================

// COLOQUE AQUI O NÚMERO DE WHATSAPP DA POLLY
// Formato: 55 + DDD + número, só dígitos
const WHATSAPP_NUMBER = "5519989822853";

function montarLinkWhats(mensagem) {
  const texto = encodeURIComponent(mensagem);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;
}

// ========================
// BOTÃO SIMPLES (usado no hero / partes antigas)
// ========================
function enviarWhatsProduto(nomeBolo) {
  const mensagem = `Olá, vim do site da DOCE MARIAE e gostaria de informações sobre o bolo: ${nomeBolo}.`;
  const url = montarLinkWhats(mensagem);
  window.open(url, "_blank");
}

// ============================
// DOM READY
// ============================
document.addEventListener("DOMContentLoaded", () => {
  // Atualizar ano no rodapé
  const anoSpan = document.getElementById("ano-atual");
  if (anoSpan) {
    anoSpan.textContent = new Date().getFullYear();
  }

  // Formulário "Fale com a confeiteira"
  const form = document.getElementById("contato-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = document.getElementById("nome").value.trim();
      const dataEvento = document.getElementById("data-evento").value;
      const tipoBolo = document.getElementById("tipo-bolo").value;
      const boloPersonalizado = document
        .getElementById("bolo-personalizado")
        .value.trim();
      const localEvento = document.getElementById("local-evento").value.trim();

      if (!nome || !dataEvento || !tipoBolo || !localEvento) {
        alert("Preencha todos os campos obrigatórios (*) antes de enviar.");
        return;
      }

      const dataFormatada = new Date(dataEvento).toLocaleDateString("pt-BR", {
        timeZone: "UTC",
      });

      // Se o cliente escreveu a descrição do bolo, usamos junto com a opção
      const descricaoBolo =
        boloPersonalizado && tipoBolo !== "Outro"
          ? `${tipoBolo} - ${boloPersonalizado}`
          : boloPersonalizado || tipoBolo;

      const mensagem = `
Olá, meu nome é ${nome}.
Gostaria de solicitar um orçamento de bolo.

Data do evento: ${dataFormatada}
Opção de bolo: ${descricaoBolo}
Local do evento: ${localEvento}

Aguardo retorno, obrigado(a)!`;

      const url = montarLinkWhats(mensagem);
      window.open(url, "_blank");
    });
  }

  // ============================
  // SELECT DE ARO (se existir na página)
  // ============================
  const selectsAro = document.querySelectorAll(".select-aro");

  selectsAro.forEach((select) => {
    select.addEventListener("change", (event) => {
      const option = event.target.selectedOptions[0];
      const preco = option.dataset.preco;

      const card = event.target.closest(".bolo-card");
      const precoEl = card?.querySelector(".bolo-preco");

      if (precoEl) {
        precoEl.textContent = `R$ ${preco},00`;
      }
    });
  });
});

// ============================
// WHATSAPP COM ARO (cards novos de bolos)
// ============================
function enviarWhatsBolo(botao) {
  const card = botao.closest(".bolo-card");
  if (!card) return;

  const select = card.querySelector(".select-aro");
  if (!select) return;

  const bolo = select.dataset.bolo;
  const aro = select.value;
  const preco = select.selectedOptions[0].dataset.preco;

  const mensagem = `Olá, vim do site da DOCE MARIAE e gostaria de fazer um pedido:

Bolo: ${bolo}
Tamanho: aro ${aro}
Preço: R$ ${preco},00`;

  const url = montarLinkWhats(mensagem);
  window.open(url, "_blank");
}

// ============================
// CARROSSEL DOS BOLOS (Bolos & Sabores)
// ============================
function scrollBolos(direcao) {
  const container = document.getElementById("bolos-carousel");
  if (!container) return;

  container.scrollBy({
    left: direcao * 320,
    behavior: "smooth",
  });
}
