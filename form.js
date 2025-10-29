// form.js — Máscaras e validação do formulário da Sementes do Amanhã

function inicializarFormulario() {
  const cpf = document.getElementById('cpf');
  const tel = document.getElementById('telefone');
  const cep = document.getElementById('cep');
  const form = document.getElementById('form-cadastro');
  const msg = document.getElementById('mensagem-validacao');

  if (!form) return; // caso a página ainda não tenha o formulário

  function onlyDigits(value) {
    return value.replace(/\D/g, '');
  }

  function maskCPF(v) {
    v = onlyDigits(v).slice(0, 11);
    if (v.length <= 3) return v;
    if (v.length <= 6) return v.replace(/(\d{3})(\d+)/, '$1.$2');
    if (v.length <= 9) return v.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
    return v.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
  }

  function maskTel(v) {
    v = onlyDigits(v).slice(0, 11);
    if (v.length <= 2) return v;
    if (v.length <= 6) return v.replace(/(\d{2})(\d+)/, '($1) $2');
    if (v.length <= 10) return v.replace(/(\d{2})(\d{4})(\d+)/, '($1) $2-$3');
    return v.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }

  function maskCEP(v) {
    v = onlyDigits(v).slice(0, 8);
    if (v.length <= 5) return v;
    return v.replace(/(\d{5})(\d{1,3})/, '$1-$2');
  }

  if (cpf) {
    cpf.addEventListener('input', () => {
      const pos = cpf.selectionStart;
      cpf.value = maskCPF(cpf.value);
      cpf.setSelectionRange(pos, pos);
    });
  }

  if (tel) {
    tel.addEventListener('input', () => {
      const pos = tel.selectionStart;
      tel.value = maskTel(tel.value);
      tel.setSelectionRange(pos, pos);
    });
  }

  if (cep) {
    cep.addEventListener('input', () => {
      const pos = cep.selectionStart;
      cep.value = maskCEP(cep.value);
      cep.setSelectionRange(pos, pos);
    });
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    msg.textContent = '';

    if (!form.checkValidity()) {
      form.reportValidity();
      msg.textContent = '⚠️ Por favor, verifique os campos obrigatórios e o formato dos dados.';
      msg.style.color = 'crimson';
      return;
    }

    msg.textContent = '✅ Cadastro enviado com sucesso (simulado). Obrigado por se cadastrar!';
    msg.style.color = 'green';
    form.reset();
  });
}
