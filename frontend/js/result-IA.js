function calcularDespesas() {
  const camposDespesas = document.querySelectorAll(".gastos input[type='number']");
  let totalDespesas = 0;

  camposDespesas.forEach((campo) => {
    const valor = parseFloat(campo.value);
    if (!isNaN(valor)) {
      totalDespesas += valor;
    }
  });

  return totalDespesas;
}

function gastosDetalhados() {
  const camposDespesas = document.querySelectorAll(".gastos input[type='number']");
  return Array.from(camposDespesas).map((campo) => {
    const valor = parseFloat(campo.value);
    if (!isNaN(valor)) {
      return { nome: campo.className, valor: valor };
    }
    return null;
  }).filter(Boolean);
}

function ganhosDetalhoados() {
  const camposGanhos = document.querySelectorAll(".ganhos input[type='number']");
  return Array.from(camposGanhos).map((campo) => {
    const valor = parseFloat(campo.value);
    if (!isNaN(valor)) {
      return { nome: campo.className, valor: valor };
    }
    return null;
  }).filter(Boolean);
}

async function gerarSituacao() {
  const campoDescricao = document.getElementById("resposta-ia");
  const campoPergunta = document.getElementById("pergunta-ia");
  const resultadoDespesas = calcularDespesas();
  const detalheDespesas = gastosDetalhados();
  const resultadoRenda = ganhosDetalhoados().reduce((total, ganho) => total + ganho.valor, 0);
  const errorMessage = document.querySelector(".error-message");
  const btnAnaliseIA = document.getElementById("btn-analise-ia");
  const btnMinhaSituacao = document.getElementById("btn-minha-situacao");

  if (!campoDescricao || !Number.isFinite(resultadoRenda) || resultadoRenda < 0) {
    if (errorMessage) {
      errorMessage.textContent = "Preencha os campos de renda e despesas antes de gerar a descrição.";
    }
    return;
  }
  campoDescricao.textContent = "A IA está analisando sua situação, aguarde...";
  campoDescricao.disabled = true;
  btnAnaliseIA.disabled = true;
  btnMinhaSituacao.disabled = true;
  campoPergunta.disabled = true;
  errorMessage.textContent = "";

  try {
    const resposta = await fetch("http://localhost:3000/api/ia/gerar-descricao", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        renda: resultadoRenda,
        despesas: resultadoDespesas,
        valoresDetalhados: detalheDespesas
      })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      errorMessage.textContent = dados.mensagem || "Erro ao gerar a descrição. Tente novamente mais tarde.";
      return;
    }

    campoDescricao.value = dados.mensagem;

  } catch (erro) {
    console.error(erro);
    console.error("Não foi possível conectar ao serviço de IA.");
    errorMessage.textContent = "Não foi possível conectar ao serviço de IA. Tente novamente mais tarde.";
  } finally {
    campoDescricao.disabled = false;
    btnAnaliseIA.disabled = false;
    btnMinhaSituacao.disabled = false;
    campoPergunta.disabled = false;
  }
}

document.getElementById("form-financeiro").addEventListener("submit", (event) => {
  event.preventDefault();
  gerarSituacao();
});

document.getElementById("btn-analise-ia").addEventListener("click", () => {
  gerarSituacao();
});