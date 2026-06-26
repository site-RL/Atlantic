// Cursor Personalizado
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
document.addEventListener('mousemove', (e) => {
  cursor.style.transform = `translate3d(${e.clientX - 6}px, ${e.clientY - 6}px, 0)`;
  ring.style.transform = `translate3d(${e.clientX - 18}px, ${e.clientY - 18}px, 0)`;
});
document.addEventListener('mousedown', () => { ring.style.transform += ' scale(0.75)'; });
document.addEventListener('mouseup', () => { ring.style.transform = ring.style.transform.replace(' scale(0.75)', ''); });

// Efeito de Revelar Elementos ao dar Scroll
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
revealElements.forEach(el => observer.observe(el));

// Sistema de Navegação entre Páginas (SPA)
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  
  const targetPage = document.getElementById('page-' + pageId);
  if (targetPage) targetPage.classList.add('active');
  
  const targetLink = document.getElementById('nav-' + pageId);
  if (targetLink) targetLink.classList.add('active');
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Funções Auxiliares de Armazenamento Local (LocalStorage Compartilhado)
function sharedGet(key) { return localStorage.getItem(key); }
function sharedSet(key, val) { localStorage.setItem(key, val); }

// Inicialização da Base de Dados Simulada (Armazenamento Padrão)
const defaultPlayers = [
  {name: 'Ch00ky_pPs', role: 'player'},
  {name: 'K1nder', role: 'player'},
  {name: 'Santi', role: 'player'},
  {name: 'Sercis', role: 'substitute'},
  {name: 'Sandro', role: 'coach'}
];
const defaultMatches = [
  {type: 'w', label: 'WAR ENERGY (3 - 1) WIN'},
  {type: 'w', label: 'ORIZON ESPORTS (3 - 2) WIN'},
  {type: 'l', label: 'NPlay GTZ (1 - 3) LOSS'},
  {type: 'w', label: 'FTW ESPORTS (3 - 0) WIN'}
];

if (!sharedGet('rl_players')) sharedSet('rl_players', JSON.stringify(defaultPlayers));
if (!sharedGet('rl_matches')) sharedSet('rl_matches', JSON.stringify(defaultMatches));
if (!sharedGet('rl_wins')) sharedSet('rl_wins', '3');
if (!sharedGet('rl_losses')) sharedSet('rl_losses', '1');

if (!sharedGet('pt_players')) sharedSet('pt_players', JSON.stringify(defaultPlayers));
if (!sharedGet('pt_matches')) sharedSet('pt_matches', JSON.stringify(defaultMatches));
if (!sharedGet('pt_wins')) sharedSet('pt_wins', '3');
if (!sharedGet('pt_losses')) sharedSet('pt_losses', '1');

// Carregar e Atualizar Conteúdos Dinamicamente na UI
function loadDynamicContent() {
  // Atualizar Textos Editáveis
  const textKeys = [
    'home-subtitle','home-desc','about-title','about-text','val1-title','val1-text','val2-title','val2-text','val3-title','val3-text',
    'rl-subtitle','rl-about-title','rl-about-text','rl-stat1','rl-stat2','rl-stat3','rl-stat4',
    'pt-subtitle','pt-about-title','pt-about-text','pt-stat1','pt-stat2','pt-stat3','pt-stat4'
  ];
  textKeys.forEach(k => {
    const saved = sharedGet('arl_' + k);
    if (saved) {
      const el = document.getElementById('view-' + k);
      if (el) el.innerText = saved;
    }
  });

  // Logos/Imagens
  ['nav-logo-img', 'hero-logo-img', 'rl-logo-img', 'pt-logo-img'].forEach(id => {
    const savedSrc = sharedGet('arl_logo_src');
    if (savedSrc) {
      const img = document.getElementById(id);
      if (img) img.src = savedSrc;
    }
  });

  // Atualizar Listas de Jogadores e Histórico de Partidas
  renderTeamData('rl');
  renderTeamData('pt');
}

function renderTeamData(prefix) {
  // Estatísticas Win/Loss
  const w = parseInt(sharedGet(prefix + '_wins') || '0');
  const l = parseInt(sharedGet(prefix + '_losses') || '0');
  const total = w + l;
  const ratio = total > 0 ? Math
