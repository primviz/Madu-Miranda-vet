const form = document.querySelector('#whatsapp-form');
function showError(el, message) {
  const field = el.closest('.field');
  field.classList.toggle('error', Boolean(message));
  el.setAttribute('aria-invalid', String(Boolean(message)));
  let feedback = field.querySelector('small');
  if (!feedback.id) feedback.id = `${el.id}-erro`;
  el.setAttribute('aria-describedby', feedback.id);
  feedback.textContent = message;
}
form.querySelectorAll('input, select, textarea').forEach(el => {
  el.addEventListener('input', () => {
    if (el.closest('.field').classList.contains('error')) showError(el, '');
  });
});
form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll('[required]').forEach(el => {
    const ok = el.value.trim() !== '';
    showError(el, ok ? '' : 'Preencha este campo.');
    if (!ok) valid = false;
  });
  const weight = form.elements.peso;
  const rawWeight = weight.value.trim();
  const numericWeight = Number(rawWeight.replace(',', '.'));
  if (rawWeight && (!/^\d+(?:[.,]\d+)?$/.test(rawWeight) || numericWeight <= 0)) {
    showError(weight, 'Informe um peso maior que zero em kg ou deixe em branco.'); valid = false;
  } else {
    showError(weight, '');
    document.querySelector('#peso-ajuda').textContent = 'Não obrigatório. Informe se souber.';
  }
  if (!valid) { form.querySelector('.error input, .error select')?.focus(); return; }
  const data = new FormData(form);
  const lines = [
    'Olá, Dra. Madu! Vim pelo site e gostaria de solicitar um atendimento.', '',
    `*Nome:* ${data.get('nome').trim()}`,
    `*Bairro:* ${data.get('bairro').trim()}`,
    data.get('pet').trim() ? `*Nome do pet:* ${data.get('pet').trim()}` : null,
    data.get('idade').trim() ? `*Idade do pet:* ${data.get('idade').trim()}` : null,
    `*Espécie:* ${data.get('especie')}`,
    `*Raça:* ${data.get('raca').trim()}`,
    `*Peso:* ${rawWeight ? rawWeight + ' kg' : 'Não informado (opcional)'}`,
    `*Serviço:* ${data.get('servico')}`,
    `*Informações adicionais:* ${data.get('mensagem').trim() || 'Não informado'}`
  ].filter(line => line !== null);
  // Este evento mede o envio validado para o WhatsApp, sem dados pessoais.
  if (typeof gtag === 'function') gtag('event', 'lead_whatsapp', {
    event_category: 'contato', event_label: 'Formulário WhatsApp', service: data.get('servico')
  });
  window.open(`https://wa.me/5571982763307?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
});
