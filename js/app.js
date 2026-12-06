window.addEventListener("DOMContentLoaded", function () {
  const campoNasc = document.getElementById("nascimento");
  const erroNasc = document.getElementById("nascimento-erro");
  if (!campoNasc || !erroNasc) return;

  const containerNasc = campoNasc.closest(".field");

  function dataEhValida(valor) {
    if (valor.length !== 10) return false;
    const [d, m, a] = valor.split("/").map(Number);
    if (a < 1900 || m < 1 || m > 12 || d < 1 || d > 31) return false;

    const dataObj = new Date(a, m - 1, d);
    const existe =
      dataObj.getFullYear() === a &&
      dataObj.getMonth() === m - 1 &&
      dataObj.getDate() === d;

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    return existe && dataObj <= hoje;
  }

  function checarData() {
    if (!dataEhValida(campoNasc.value)) {
      erroNasc.textContent = "Insira uma data válida";
      erroNasc.style.color = "#dc2626";
      erroNasc.style.display = "block";
      campoNasc.style.borderColor = "#dc2626";
      if (containerNasc) containerNasc.classList.add("is-invalid", "has-error");
    } else {
      erroNasc.textContent = "";
      erroNasc.style.display = "";
      campoNasc.style.borderColor = "";
      if (containerNasc) containerNasc.classList.remove("is-invalid", "has-error");
    }
  }

  campoNasc.addEventListener("blur", checarData);
  campoNasc.addEventListener("input", function () {
    if (erroNasc.textContent !== "" || campoNasc.value.length === 10) {
      checarData();
    }
  });
});

const formulario = document.querySelector("form");
const campoEmail = document.getElementById("email");
const erroEmail = document.getElementById("email-erro");
const containerEmail = campoEmail ? campoEmail.closest(".field") : null;


if (formulario) {
  formulario.setAttribute("novalidate", true);
}


function verificarEmailNaTela() {
  if (!campoEmail || !erroEmail) return true;

  const ehValido = validarEmail(campoEmail.value);

  if (!ehValido) {
    erroEmail.textContent = "Insira um e-mail válido";
    erroEmail.style.color = "#dc2626";
    campoEmail.style.borderColor = "#dc2626";
    campoEmail.style.outlineColor = "#dc2626";
    if (containerEmail) containerEmail.classList.add("is-invalid", "has-error");
    return false;
  } else {
    erroEmail.textContent = "";
    campoEmail.style.borderColor = "";
    campoEmail.style.outlineColor = "";
    if (containerEmail) containerEmail.classList.remove("is-invalid", "has-error");
    return true;
  }
}


if (campoEmail && erroEmail) {

  campoEmail.addEventListener("blur", verificarEmailNaTela);


  campoEmail.addEventListener("input", function () {
    if (erroEmail.textContent !== "") {
      verificarEmailNaTela();
    }
  });
}


window.addEventListener("DOMContentLoaded", function () {
  const campoTel = document.getElementById("telefone");
  const erroTel = document.getElementById("telefone-erro");
  if (!campoTel || !erroTel) return;

  const containerTel = campoTel.closest(".field");

  function telefoneEhValido(valor) {
    const numeros = valor.replace(/\D/g, "");
    return numeros.length >= 10 && numeros.length <= 11;
  }

  function checarTelefone() {
    if (!telefoneEhValido(campoTel.value)) {
      erroTel.textContent = "Insira um telefone válido";
      erroTel.style.color = "#dc2626";
      erroTel.style.display = "block";
      campoTel.style.borderColor = "#dc2626";
      if (containerTel) containerTel.classList.add("is-invalid", "has-error");
    } else {
      erroTel.textContent = "";
      erroTel.style.display = "";
      campoTel.style.borderColor = "";
      if (containerTel) containerTel.classList.remove("is-invalid", "has-error");
    }
  }

  campoTel.addEventListener("blur", checarTelefone);
  campoTel.addEventListener("input", function () {
    if (erroTel.textContent !== "" || telefoneEhValido(campoTel.value)) {
      checarTelefone();
    }
  });
});



if (formulario) {
  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const nomeValor = document.getElementById("nome").value;
    const dataValor = document.getElementById("data-nascimento").value;
    const cpfValor = document.getElementById("cpf").value;
    const telefoneValor = document.getElementById("telefone").value;

    const emailValido = verificarEmailNaTela();

    if (!validarNome(nomeValor)) {
      alert("Por favor, digite seu nome completo.");
      return;
    }


    if (!validarCpf(cpfValor)) {
      alert("Por favor, preencha o CPF completo (000.000.000-00).");
      return;
    }

    if (!validarTelefone(telefoneValor)) {
      alert("Por favor, preencha um telefone válido com DDD.");
      return;
    }

    if (!emailValido) {
      campoEmail.focus();
      return;
    }

    alert("Cadastro validado com sucesso!");
  });
}



window.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form");
  if (!form) return;


  const checks = {
    nome: (v) => v.trim().length >= 3,
    nascimento: (v) => {
      if (v.length !== 10) return false;
      const [d, m, a] = v.split("/").map(Number);
      if (a < 1900 || m < 1 || m > 12 || d < 1 || d > 31) return false;
      const dataObj = new Date(a, m - 1, d);
      const existe = dataObj.getFullYear() === a && dataObj.getMonth() === m - 1 && dataObj.getDate() === d;
      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);
      return existe && dataObj <= hoje;
    },
    cpf: (v) => v.replace(/\D/g, "").length === 11,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    telefone: (v) => {
      const nums = v.replace(/\D/g, "");
      return nums.length >= 10 && nums.length <= 11;
    }
  };

  const mensagens = {
    nome: "Insira seu nome completo",
    nascimento: "Insira uma data válida",
    cpf: "Insira um CPF válido",
    email: "Insira um e-mail válido",
    telefone: "Insira um telefone válido"
  };

  function aplicarEstadoCampo(id, valido, msg) {
    const input = document.getElementById(id);
    const erro = document.getElementById(id + "-erro");
    const container = input ? input.closest(".field") : null;
    if (!input || !erro) return;

    if (!valido) {
      erro.textContent = msg;
      erro.style.color = "#dc2626";
      erro.style.display = "block";
      if (input.type !== "checkbox") input.style.borderColor = "#dc2626";
      if (container) container.classList.add("is-invalid", "has-error");
    } else {
      erro.textContent = "";
      erro.style.display = "";
      if (input.type !== "checkbox") input.style.borderColor = "";
      if (container) container.classList.remove("is-invalid", "has-error");
    }
  }


  form.addEventListener("submit", function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();

    let tudoValido = true;
    let primeiroInvalido = null;


    for (const id of Object.keys(checks)) {
      const input = document.getElementById(id);
      if (!input) continue;

      const valido = checks[id](input.value);
      aplicarEstadoCampo(id, valido, mensagens[id]);

      if (!valido) {
        tudoValido = false;
        if (!primeiroInvalido) primeiroInvalido = input;
      }
    }


    const termos = document.getElementById("termos");
    if (termos) {
      aplicarEstadoCampo("termos", termos.checked, "Você precisa aceitar os termos para continuar");
      if (!termos.checked) {
        tudoValido = false;
        if (!primeiroInvalido) primeiroInvalido = termos;
      }
    }


    if (!tudoValido) {
      if (primeiroInvalido) primeiroInvalido.focus();
      return;
    }


    const modal = document.getElementById("sucesso");
    const primeiroNome = document.getElementById("nome").value.trim().split(" ")[0];
    const emailDigitado = document.getElementById("email").value.trim();

    const spanNome = document.querySelector("[data-success-name]");
    const strongEmail = document.querySelector("[data-success-email]");

    if (spanNome) spanNome.textContent = primeiroNome || "participante";
    if (strongEmail) strongEmail.textContent = emailDigitado;

    if (modal && typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      alert("Inscrição feita com sucesso!");
    }

    form.reset();
  }, true);
});
