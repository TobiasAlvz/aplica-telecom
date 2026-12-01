// No network requests, persistence, forms, credentials, or tracking. Preview only.
const messages = Object.freeze({
  cliente: ['Área do cliente', 'Este botão será conectado à central oficial da APLiCA Telecom. O endereço ainda precisa ser confirmado. Nenhuma autenticação ocorre neste protótipo.'],
  restrita: ['Área restrita', 'Redirecionamento previsto para o sistema interno existente. O endereço e as permissões serão validados antes da publicação.'],
  apps: ['Aplicativos', 'Os links oficiais e as dependências técnicas dos aplicativos serão fornecidos pela empresa. A publicação depende dessa verificação.'],
  contato: ['Atendimento', 'O WhatsApp, os telefones e os horários oficiais ainda não foram fornecidos. Nenhuma mensagem é enviada por esta demonstração.'],
  promos: ['Promoções', 'Esta área está reservada para campanhas reais, preços, vigência e condições aprovadas pela empresa.'],
  noticias: ['Notícias', 'Área preparada para receber notícias e comunicados oficiais. Nenhuma publicação fictícia é apresentada como verdadeira.'],
  dicas: ['Dicas de conexão', 'Exemplo de categoria editorial. Dicas e materiais serão revisados antes da publicação.'],
  instagram: ['Instagram', 'O endereço do perfil oficial será confirmado pelo responsável da empresa.'],
  privacidade: ['Privacidade e dados', 'Esta demonstração não envia, coleta nem armazena dados pessoais. A política definitiva deverá refletir os tratamentos reais do site, os fornecedores, as bases legais e os canais de direitos dos titulares.'],
  termos: ['Termos de uso', 'Minuta ainda pendente de validação jurídica e empresarial. Este protótipo não permite contratação de serviços.'],
  cookies: ['Cookies e rastreamento', 'Este protótipo não utiliza cookies, armazenamento local, analytics ou scripts de rastreamento. Na versão definitiva, o consentimento e as preferências serão implementados se necessários.'],
  reembolso: ['Cancelamento e reembolso', 'As regras legais e contratuais aplicáveis deverão ser confirmadas com a empresa antes da publicação. Não há compra ou contratação nesta demonstração.'],
  cidade: ['Escolha sua cidade', 'Seleção ilustrativa. Não verifica cobertura, disponibilidade, endereço ou planos reais.']
});
const dialog = document.querySelector('#info-dialog');
const title = document.querySelector('#dialog-title');
const text = document.querySelector('#dialog-text');
const cityControls = document.querySelector('#city-controls');
const citySelect = document.querySelector('#city-select');
const infoConfirm = document.querySelector('#info-confirm');
const region = document.querySelector('#plan-region');
const allowedCities = new Set(['Juru', 'Tavares', 'Quixaba']);
let selectedCity = '';
let lastTrigger = null;
function openDialog(key, trigger) {
  if (!Object.hasOwn(messages, key)) return;
  const [heading, body] = messages[key];
  lastTrigger = trigger;
  title.textContent = heading;
  text.textContent = body;
  cityControls.hidden = key !== 'cidade';
  infoConfirm.hidden = key === 'cidade';
  citySelect.value = selectedCity;
  if (!dialog.open) dialog.showModal();
}
function chooseCity(value) {
  if (!allowedCities.has(value)) return;
  selectedCity = value;
  document.querySelectorAll('[data-city-label]').forEach(el => el.textContent = value);
  document.querySelectorAll('[data-city]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.city === value)));
  region.textContent = `Cidade selecionada: ${value}. Planos ilustrativos; cobertura a confirmar.`;
}
document.querySelectorAll('[data-dialog]').forEach(el => el.addEventListener('click', () => openDialog(el.dataset.dialog, el)));
document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => dialog.close()));
dialog.addEventListener('close', () => { if (lastTrigger) lastTrigger.focus(); });
document.querySelector('#city-confirm').addEventListener('click', () => {
  if (!allowedCities.has(citySelect.value)) { citySelect.focus(); return; }
  chooseCity(citySelect.value); dialog.close();
});
document.querySelectorAll('[data-city]').forEach(el => el.addEventListener('click', () => { chooseCity(el.dataset.city); openDialog('cidade', el); }));
document.querySelectorAll('[data-filter]').forEach(el => el.addEventListener('click', () => {
  const filter = el.dataset.filter;
  if (filter !== 'residencial' && filter !== 'empresarial') return;
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
  document.querySelectorAll('[data-plan-group]').forEach(card => { card.hidden = card.dataset.planGroup !== filter; });
}));
document.querySelectorAll('[data-plan]').forEach(el => el.addEventListener('click', () => {
  lastTrigger = el;
  title.textContent = `${el.dataset.plan} — ${el.dataset.speed} Mega`;
  text.textContent = `Plano exclusivamente ilustrativo${selectedCity ? ` para a experiência de ${selectedCity}` : ''}. Velocidade, valor, benefícios, fidelidade e disponibilidade não foram aprovados. Nenhuma contratação será realizada.`;
  cityControls.hidden = true; infoConfirm.hidden = false;
  if (!dialog.open) dialog.showModal();
}));
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
function setMenu(open) { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); }
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a,button').forEach(link => link.addEventListener('click', () => { if (nav.classList.contains('open')) { setMenu(false); if (link.tagName === 'BUTTON') lastTrigger = toggle; } }));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !dialog.open && nav.classList.contains('open')) {setMenu(false);toggle.focus();} });
