// ===== JavaScript do site Maré Boa =====
// O site funciona sem este arquivo; ele só adiciona recursos extras.

const PRECO_POR_PESSOA = 699;
const DATA_EMBARQUE = new Date(2027, 2, 12); // 12/03/2027 (em JavaScript, março é o mês 2)

// Transforma um número em dinheiro: 699 vira "R$ 699,00"
function formatarDinheiro(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Atalho para buscar um elemento na página
const buscar = (seletor) => document.querySelector(seletor);

// ----- Menu do celular: fecha ao escolher um link -----
const caixaMenu = buscar("#alternarMenu");

if (caixaMenu) {
  document.querySelectorAll(".menu a").forEach((link) => {
    link.addEventListener("click", () => { caixaMenu.checked = false; });
  });
}

// ----- Contagem regressiva (página inicial) -----
const secaoContagem = buscar("#contagem");

function atualizarContagem() {
  const falta = DATA_EMBARQUE - new Date(); // diferença em milissegundos
  const texto = buscar("#textoContagem");

  if (falta <= 0) {
    texto.textContent = "A data de embarque desta viagem já chegou.";
    buscar(".relogio").hidden = true;
    return;
  }

  const segundos = Math.floor(falta / 1000);
  buscar("#dias").textContent = Math.floor(segundos / 86400);
  buscar("#horas").textContent = Math.floor(segundos / 3600) % 24;
  buscar("#minutos").textContent = Math.floor(segundos / 60) % 60;
  buscar("#segundos").textContent = segundos % 60;
  texto.textContent = "Contagem regressiva para 12 de março de 2027";
}

if (secaoContagem) {
  atualizarContagem();
  secaoContagem.hidden = false;
  setInterval(atualizarContagem, 1000); // repete a cada 1 segundo
}

// ----- Simulador de valor (página inicial) -----
const simulador = buscar("#simulador");

if (simulador) {
  const campo = buscar("#quantidade");

  // Mantém a quantidade entre 1 e 20 e atualiza o total
  function atualizarSimulador(quantidade) {
    const valida = Math.min(Math.max(Math.round(quantidade) || 1, 1), 20);
    campo.value = valida;
    buscar("#totalSimulado").textContent = formatarDinheiro(valida * PRECO_POR_PESSOA);
  }

  buscar("#botaoMenos").addEventListener("click", () => atualizarSimulador(Number(campo.value) - 1));
  buscar("#botaoMais").addEventListener("click", () => atualizarSimulador(Number(campo.value) + 1));
  campo.addEventListener("change", () => atualizarSimulador(Number(campo.value)));
  simulador.hidden = false;
}

// ----- Formulário de inscrição -----
const campoParticipantes = buscar("#participantes");

if (campoParticipantes) {
  const caixaTotal = buscar("#caixaTotal");
  const campoTelefone = buscar("#telefone");

  // Total estimado conforme os participantes escolhidos
  campoParticipantes.addEventListener("change", () => {
    const quantidade = parseInt(campoParticipantes.value, 10); // pega o número do começo do texto

    if (!quantidade) {
      caixaTotal.hidden = true;
      return;
    }

    const total = formatarDinheiro(quantidade * PRECO_POR_PESSOA);
    buscar("#totalCadastro").textContent = campoParticipantes.value.includes("ou mais") ? `a partir de ${total}` : total;
    caixaTotal.hidden = false;
  });

  // Máscara do telefone: (00) 00000-0000
  campoTelefone.addEventListener("input", () => {
    let numero = campoTelefone.value.replace(/\D/g, "").slice(0, 11);

    if (numero.length > 10) {
      numero = numero.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
    } else if (numero.length > 6) {
      numero = numero.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else if (numero.length > 2) {
      numero = numero.replace(/(\d{2})(\d{0,5})/, "($1) $2");
    }

    campoTelefone.value = numero;
  });

  // Aviso ao enviar
  buscar("form").addEventListener("submit", () => {
    buscar("#mensagemEnvio").textContent = "Abrindo seu programa de e-mail com os dados da inscrição...";
  });
}
