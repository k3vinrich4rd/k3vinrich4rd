// Como executar: node scripts/destaques.mjs   (grava assets/destaques/*.svg: dois projetos, tema escuro e claro)
// Rodado por: à mão, quando o status ou o texto de um projeto em destaque mudar (o README só aponta para esses arquivos).
// Cartões dos "Projetos em destaque": borda em gradiente (Spring → Docker) que gira devagar, ponto de status pulsando,
// brilho que varre o topo e o status escrito em texto com ícone (nunca só cor). Desligado em prefers-reduced-motion.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { escrever, xml } from './lib.mjs';
import { ESCURO, CLARO, SANS, texturaTech, finalizar } from './tema.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const PROJETOS = {
  'rkf-bank': {
    // cor própria de cada projeto: RKF Bank = azul Java, Barbearia = laranja Java
    cor: { escuro: ['#6FA3C7', '#3A75B0'], claro: ['#2B5F8F', '#2B5F8F'] },
    tag: 'PORTFÓLIO', titulo: 'RKF Bank', sub: 'Projeto de portfólio · banco digital',
    linhas: ['Banco simulado: sem clientes nem dinheiro real', 'Idempotência · lock otimista · JWT · 360 testes'],
    aria: 'RKF Bank, projeto de portfólio, em migração: o banco de dados está indo para o Neon e os links de teste voltam depois. Ver o código.',
  },
  barbearia: {
    cor: { escuro: ['#F89820', '#E76F00'], claro: ['#B45309', '#B45309'] },
    tag: 'BETA', titulo: 'Barbearia Altas Horas', sub: 'Beta · depois na web e na Play Store',
    linhas: ['Agenda online da barbearia do meu pai', 'Modulith · EXCLUDE no PostgreSQL · 1.000+ testes'],
    aria: 'Barbearia Altas Horas, em beta e depois na web e na Play Store, em migração: o banco de dados está indo para o Neon e os links de teste voltam depois. Ver o código.',
  },
};

function cartao(p, T, claro) {
  const [texto, anel] = p.cor[claro ? 'claro' : 'escuro']; // texto/acento (4,5:1) e anel
  const dourado = claro ? '#8A6A00' : '#F2CC60'; // selo "em migração"
  const tx = texturaTech(400, 262, T, 'dt', { trechos: 3 });
  const ext = 'M16 0 H384 A16 16 0 0 1 400 16 V246 A16 16 0 0 1 384 262 H16 A16 16 0 0 1 0 246 V16 A16 16 0 0 1 16 0 Z';
  const int = 'M18.5 2.5 H381.5 A16 16 0 0 1 397.5 18.5 V243.5 A16 16 0 0 1 381.5 259.5 H18.5 A16 16 0 0 1 2.5 243.5 V18.5 A16 16 0 0 1 18.5 2.5 Z';
  return finalizar(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="262" viewBox="0 0 400 262" role="img" aria-label="${xml(p.aria)}">
  <!-- Gerado por scripts/destaques.mjs (${claro ? 'tema claro' : 'tema escuro'}). Não edite à mão. -->
  <defs>
    <linearGradient id="fundo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${T.fundo}"/><stop offset="1" stop-color="${T.cartao}"/></linearGradient>
    <linearGradient id="giro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${anel}"/><stop offset=".35" stop-color="${texto}"/><stop offset=".55" stop-color="${T.borda}"/><stop offset=".8" stop-color="${T.borda}"/><stop offset="1" stop-color="${anel}"/></linearGradient>
    <linearGradient id="varre" x1="0" x2="1"><stop offset="0" stop-color="${texto}" stop-opacity="0"/><stop offset=".5" stop-color="${texto}" stop-opacity=".9"/><stop offset="1" stop-color="${texto}" stop-opacity="0"/></linearGradient>
    ${tx.defs}
    <clipPath id="anel"><path clip-rule="evenodd" d="${ext} ${int}"/></clipPath>
    <clipPath id="miolo"><path d="${int}"/></clipPath>
  </defs>
  <style>
    .t { font: 800 26px ${SANS}; fill: ${T.texto}; }
    .s { font: 600 14px ${SANS}; fill: ${T.texto}; }
    .m { font: 400 12.5px ${SANS}; fill: ${T.apagado}; }
    .tag { font: 700 10.5px ${SANS}; letter-spacing: 1.4px; fill: ${texto}; }
    .cta { font: 700 13px ${SANS}; fill: ${texto}; }
    .pill { font: 700 10.5px ${SANS}; letter-spacing: .8px; fill: ${dourado}; }
    .st { font: 400 12.5px ${SANS}; fill: ${T.texto}; }
    .dot { animation: p 2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .gira { animation: r 12s linear infinite; transform-box: view-box; transform-origin: 200px 131px; }
    .giro-emoji { animation: r 3s linear infinite; transform-box: fill-box; transform-origin: center; }
    .varre { animation: s 5s ease-in-out infinite; }
    .in { animation: f .9s ease-out both; }
    .seta { animation: a 1.6s ease-in-out infinite; }
    @keyframes p { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .4; transform: scale(1.5); } }
    @keyframes r { to { transform: rotate(360deg); } }
    @keyframes s { 0% { transform: translateX(-420px); } 60%,100% { transform: translateX(420px); } }
    @keyframes f { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
    @keyframes a { 0%,100% { transform: translateX(0); } 50% { transform: translateX(4px); } }
  </style>
  <path d="${ext}" fill="url(#fundo)"/>
  <g clip-path="url(#miolo)">${tx.corpo}</g>
  <g clip-path="url(#miolo)"><rect class="varre" x="0" y="2.5" width="400" height="3" fill="url(#varre)"/></g>
  <g clip-path="url(#anel)"><rect class="gira" x="-200" y="-200" width="800" height="662" fill="url(#giro)"/></g>
  <circle class="dot" cx="30" cy="30" r="5" fill="${texto}"/>
  <text class="tag" x="44" y="34">${xml(p.tag)}</text>
  <rect x="246" y="18" width="134" height="24" rx="12" fill="${dourado}" fill-opacity="${claro ? '.10' : '.16'}" stroke="${dourado}" stroke-opacity=".8"/>
  <text class="pill" x="257" y="34">🔄 EM MIGRAÇÃO</text>
  <g class="in">
    <text class="t" x="24" y="82">${xml(p.titulo)}</text>
    <text class="s" x="24" y="106">${xml(p.sub)}</text>
    <text class="m" x="24" y="128">${xml(p.linhas[0])}</text>
    <text class="m" x="24" y="146">${xml(p.linhas[1])}</text>
    <rect x="20" y="170" width="360" height="50" rx="10" fill="${anel}" fill-opacity="${claro ? '.07' : '.12'}" stroke="${anel}" stroke-opacity=".6"/>
    <text x="32" y="190" font-size="13" class="giro-emoji">🔄</text>
    <text class="st" x="52" y="190">Banco de dados indo para o Neon.</text>
    <text class="st" x="52" y="208">Os links de teste voltam quando terminar.</text>
    <text class="cta" x="24" y="244">Ver o código e os testes <tspan class="seta">›</tspan></text>
  </g>
</svg>
`, { extra: '.varre { display: none; }' });
}

for (const [id, p] of Object.entries(PROJETOS)) {
  escrever(path.join(RAIZ, 'assets', 'destaques', `${id}-escuro.svg`), cartao(p, ESCURO, false));
  escrever(path.join(RAIZ, 'assets', 'destaques', `${id}-claro.svg`), cartao(p, CLARO, true));
}
console.log('destaques gravados');
