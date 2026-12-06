const campoNome = document.getElementById("nome");

if (campoNome) {
  campoNome.addEventListener("input", function (e) {
    e.target.value = e.target.value.replace(/[0-9]/g, "");
  });
}


const campoNascimento = document.getElementById("nascimento");
if (campoNascimento) {
  campoNascimento.addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "");

    if (valor.length > 2) {
      valor = valor.replace(/^(\d{2})(\d)/, "$1/$2");
    }
    if (valor.length > 5) {
      valor = valor.replace(/^(\d{2})\/(\d{2})(\d)/, "$1/$2/$3");
    }

    e.target.value = valor;
  });
}


const campoCpf = document.getElementById("cpf");

if (campoCpf) {
  campoCpf.addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "");

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    e.target.value = valor;
  });
}


const campoTelefone = document.getElementById("telefone");

if (campoTelefone) {
  campoTelefone.addEventListener("input", function (e) {
    let valor = e.target.value.replace(/\D/g, "");

    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
    valor = valor.replace(/(\d)(\d{4})$/, "$1-$2");

    e.target.value = valor;
  });
}