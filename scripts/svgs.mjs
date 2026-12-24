// Como executar: não roda sozinho; é importado por scripts/atualizar-readme.mjs (node scripts/atualizar-readme.mjs).
// Rodado por: Action "Atualizar README", via atualizar-readme.mjs.
// SVGs animados do README (história, números, botões, IDE, divisor e chamada final).
// Tudo é gerado a partir do progresso.json, para continuar se atualizando sozinho.
// O GitHub mostra SVG como imagem: animação CSS funciona, clique só no <a> ou <summary> em volta.
import { xml, semDemo } from './lib.mjs';
import { ESCURO as C, SANS, MONO, assinatura, texturaTech, finalizar } from './tema.mjs';

// Paleta Java: laranja #E76F00/#F89820 + azul #5382A1/#3A75B0, com Spring, Docker e AWS só como cor de cada tema, sobre o cinza-carvão do GitHub escuro (scripts/tema.mjs).
const DOCKER = C.docker; // #2496ED, preenchimentos, texto e traços secundários
const SPRING = C.spring; // #6DB33F
const JAVA = C.java; // #E76F00, só detalhe pequeno
const CIANO = C.ciano; // #6FA3C7, azul Java claro (texto e acento, passa de 4,5:1)
const LARANJA = C.laranja; // #F89820, texto e destaque
const AZUL = C.azul; // #3A75B0, preenchimentos
const FUNDO = C.fundo;
const CARTAO = C.cartao;
const BORDA = C.borda;
const TEXTO = C.texto;
const APAGADO = C.apagado;
const VERDE = C.verde;

const cabecalho = (w, h, rotulo) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${xml(rotulo)}">
  <!-- Gerado por scripts/svgs.mjs. Não edite à mão. -->`;

const gradientes = assinatura('marca');

// ---------- 🧑🏿 avatar do Kevin ----------

const PELE = '#5a3520';
const PELE_SOMBRA = '#45281a';
const CABELO = '#121212';
const BEGE = '#F8FAFC'; // camisa social branca
const BEGE_SOMBRA = '#AEB9C7'; // dobras, gola e contorno da camisa (aparece também no fundo claro)
const BOTAO = '#8A97A8';
const METAL = '#E6EDF3'; // armação do óculos, brinco e piercing

/**
 * Avatar vetorial do Kevin: homem negro, cabelo na máquina 1, bigode e barbicha, óculos de armação visível, brincos de
 * argola nas duas orelhas, piercing na sobrancelha e camisa social branca (colarinho e 3 botões). Sem nenhum roxo.
 * Desenhado numa caixa de 100x120; `escala` e a posição (canto superior esquerdo) vêm de fora.
 * Com `acenar`, o braço direito acena; com `andar`, o corpo balança como quem caminha.
 */
export function avatar(x, y, escala = 1, { acenar = false, andar = false } = {}) {
  const braco = acenar
    ? `<g class="aceno" style="transform-origin: 80px 92px">
        <path d="M78 92 Q92 74 94 56" stroke="${BEGE}" stroke-width="11" stroke-linecap="round" fill="none"/>
        <path d="M80 94 Q94 76 96 58" stroke="${BEGE_SOMBRA}" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".7"/>
        <circle cx="94" cy="52" r="7" fill="${PELE}"/>
      </g>`
    : '';
  return `<g transform="translate(${x} ${y}) scale(${escala})">
    <g class="${andar ? 'anda-avatar' : ''}">
      <ellipse cx="50" cy="121" rx="30" ry="3" fill="#000" opacity=".35"/>
      <!-- camisa social branca: corpo, dobra lateral, colarinho com abertura em V, carcela e 3 botões -->
      <path d="M12 120 C12 90 29 78 50 78 C71 78 88 90 88 120 Z" fill="${BEGE}" stroke="${BEGE_SOMBRA}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M13 120 C13 100 19 88 29 82" fill="none" stroke="${BEGE_SOMBRA}" stroke-width="2" stroke-linecap="round" opacity=".8"/>
      <rect x="42" y="62" width="16" height="18" rx="5" fill="${PELE_SOMBRA}"/>
      <path d="M41 79 L50 91 L59 79 Z" fill="${PELE_SOMBRA}"/>
      <path d="M36 78.5 L50 92 L43.5 98 L29.5 84 Z" fill="${BEGE}" stroke="${BEGE_SOMBRA}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M64 78.5 L50 92 L56.5 98 L70.5 84 Z" fill="${BEGE}" stroke="${BEGE_SOMBRA}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M50 92 V120" stroke="${BEGE_SOMBRA}" stroke-width="3.2"/>
      <circle cx="50" cy="100" r="1.6" fill="${BOTAO}"/><circle cx="50" cy="108" r="1.6" fill="${BOTAO}"/><circle cx="50" cy="116" r="1.6" fill="${BOTAO}"/>
      <circle cx="28" cy="46" r="5.5" fill="${PELE_SOMBRA}"/>
      <circle cx="72" cy="46" r="5.5" fill="${PELE_SOMBRA}"/>
      <!-- brincos: uma argola pequena no lóbulo de cada orelha -->
      <circle cx="28" cy="53.6" r="2.7" fill="none" stroke="#A9B3C1" stroke-width="1.4"/>
      <circle cx="72" cy="53.6" r="2.7" fill="none" stroke="#A9B3C1" stroke-width="1.4"/>
      <ellipse cx="50" cy="44" rx="22" ry="25" fill="${PELE}"/>
      <!-- cabelo na máquina 1: sombra fina e rente, acompanhando o formato do crânio -->
      <path d="M28.5 40 C27 24 37 19.5 50 19.5 C63 19.5 73 24 71.5 40 C69 31 61 28.5 50 28.5 C39 28.5 31 31 28.5 40 Z" fill="${CABELO}" opacity=".88"/>
      <path d="M30 38 C32 27 40 23 50 23 C60 23 68 27 70 38" fill="none" stroke="${CABELO}" stroke-width="1" opacity=".5"/>
      <path d="M38 36 h7 M55 36 h7" stroke="${CABELO}" stroke-width="2.4" stroke-linecap="round"/>
      <!-- piercing na sobrancelha do lado esquerdo do desenho: duas bolinhas metálicas na ponta externa -->
      <path d="M39.4 33.6 V38.4" stroke="${METAL}" stroke-width=".7"/>
      <circle cx="39.4" cy="33.5" r="1.25" fill="${METAL}" stroke="#8B949E" stroke-width=".35"/>
      <circle cx="39.4" cy="38.5" r="1.25" fill="${METAL}" stroke="#8B949E" stroke-width=".35"/>
      <circle cx="42" cy="45" r="2.4" fill="#0d0d0d"/>
      <circle cx="58" cy="45" r="2.4" fill="#0d0d0d"/>
      <!-- óculos de armação visível: duas lentes, ponte e hastes até as orelhas -->
      <g fill="#9FD6F5" fill-opacity=".14" stroke="${METAL}" stroke-width="1.35" stroke-linejoin="round">
        <rect x="34.5" y="40.3" width="15" height="11.4" rx="4.2"/>
        <rect x="50.5" y="40.3" width="15" height="11.4" rx="4.2"/>
      </g>
      <path d="M49.6 44.4 Q50 43.2 50.4 44.4" fill="none" stroke="${METAL}" stroke-width="1.35"/>
      <path d="M34.5 43.8 L29.2 43 M65.5 43.8 L70.8 43" stroke="${METAL}" stroke-width="1.6" stroke-linecap="round"/>
      <!-- bigode e barbicha -->
      <path d="M40.5 54 C43 51.5 47.5 52.5 50 54.2 C52.5 52.5 57 51.5 59.5 54 C57 56.6 53 56 50 55.4 C47 56 43 56.6 40.5 54 Z" fill="${CABELO}"/>
      <path d="M45 63.5 C46 66 48 69.5 50 70.5 C52 69.5 54 66 55 63.5 C53 64.6 47 64.6 45 63.5 Z" fill="${CABELO}"/>
      <path d="M45 59.4 Q50 62.6 55 59.4" stroke="#f2e6dc" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      ${braco}
    </g>
  </g>`;
}

export const estiloAvatar = `
    .aceno { animation: aceno 1.8s ease-in-out infinite; }
    @keyframes aceno { 0%,55%,100% { transform: rotate(0deg); } 12%,36% { transform: rotate(16deg); } 24%,48% { transform: rotate(-10deg); } }
    .anda-avatar { animation: passo .5s ease-in-out infinite alternate; }
    @keyframes passo { from { transform: translateY(0); } to { transform: translateY(-4px); } }`;

// ---------- 📖 história em cenas ----------

export function historia({ testes, praticadas, total, foco }) {
  const cenas = [
    ['2022', '🚪', 'A porta de entrada', ['Programa Catalisa da Zup Innovation', 'Lógica, POO, SOLID e Design Patterns', 'Spring Boot, JPA, Mockito e Spring Security']],
    ['2023', '🧪', 'Novas linguagens, mais testes', ['Kotlin + Spring Boot no BookMarket', 'Testes automatizados e Mockito (Alura)', 'Spring Boot 3']],
    ['2024', '🧱', 'Base sólida', ['Spring Boot Essentials (DevDojo)', 'API REST de cadastro de estudantes', 'Menos volume, mais profundidade']],
    ['2025', '🎓', 'Formação profissional', ['Formação Spring Professional (DevSuperior)', 'Injeção de dependência e componentes', 'Projeto em dupla: LkBank']],
    ['2026', '🏦', 'Projeto de verdade', ['Java 25 + Spring Boot 4', `RKF Bank: ${testes} testes, CI, logs e lock otimista`, 'Workshops JPA e MongoDB · CRUD nota 10/10']],
    ['Agora', '🚀', 'Rumo ao Pleno', [`${praticadas} de ${total} competências de Pleno praticadas`, 'Ex-Zup Innovation (2022–2026), serviço para o Itaú', `Próximo passo: ${foco}`]],
  ];
  const n = cenas.length;
  const fatia = 4; // segundos por cena
  const ciclo = n * fatia;
  const pct = (100 / n).toFixed(3);
  const xs = cenas.map((_, i) => 110 + i * (980 / (n - 1)));
  // Keyframes do marcador: anda de um ano para o outro e espera na cena.
  const passos = cenas.map((_, i) => {
    const ini = ((i * 100) / n).toFixed(2);
    const fim = (((i + 1) * 100) / n - 3).toFixed(2);
    return `${ini}% { transform: translateX(${(xs[i] - xs[0]).toFixed(1)}px); } ${fim}% { transform: translateX(${(xs[i] - xs[0]).toFixed(1)}px); }`;
  }).join(' ');
  const g = cenas.map(([ano, icone, titulo, linhas], i) => `
  <g class="cena${i === n - 1 ? ' ultima' : ''}" style="animation-delay:${i * fatia}s">
    <text x="120" y="118" font-size="64">${icone}</text>
    <text x="220" y="92" class="ano">${xml(ano)}</text>
    <text x="220" y="132" class="titulo">${xml(titulo)}</text>
    ${linhas.map((l, j) => `<text x="${222}" y="${178 + j * 30}" class="linha"><tspan fill="${CIANO}">▸ </tspan>${xml(l)}</text>`).join('\n    ')}
  </g>`).join('');
  const marcos = cenas.map(([ano], i) => `
    <circle cx="${xs[i]}" cy="318" r="7" fill="${FUNDO}" stroke="${CIANO}" stroke-width="2"/>
    <text x="${xs[i]}" y="346" text-anchor="middle" class="marco">${xml(ano)}</text>`).join('');
  return finalizar(`${cabecalho(1200, 370, `Minha história em ${n} cenas, de 2022 até agora: ${cenas.map((c) => `${c[0]} ${c[2]}`).join('; ')}`)}
  <defs>${gradientes}
    <radialGradient id="brilho" cx=".85" cy=".2" r=".6"><stop offset="0" stop-color="${DOCKER}" stop-opacity=".22"/><stop offset="1" stop-color="${DOCKER}" stop-opacity="0"/></radialGradient>
  </defs>
  <style>
    .ano { font: 800 34px ${SANS}; fill: ${CIANO}; }
    .titulo { font: 700 30px ${SANS}; fill: ${TEXTO}; }
    .linha { font: 400 19px ${SANS}; fill: #C9D1D9; }
    .marco { font: 600 13px ${SANS}; fill: ${APAGADO}; }
    .cena { opacity: 0; animation: cena ${ciclo}s infinite; }
    @keyframes cena { 0% { opacity: 0; transform: translateY(14px); } 2% { opacity: 1; transform: none; } ${(pct - 2).toFixed(2)}% { opacity: 1; transform: none; } ${pct}% { opacity: 0; transform: translateY(-10px); } 100% { opacity: 0; } }
    .marcador { animation: anda ${ciclo}s cubic-bezier(.6,0,.2,1) infinite; }
    @keyframes anda { ${passos} 100% { transform: translateX(${(xs[n - 1] - xs[0]).toFixed(1)}px); } }
    .rastro { transform-origin: ${xs[0]}px 0; animation: rastro ${ciclo}s cubic-bezier(.6,0,.2,1) infinite; }
    @keyframes rastro { ${cenas.map((_, i) => `${((i * 100) / n).toFixed(2)}% { transform: scaleX(${((xs[i] - xs[0]) / (xs[n - 1] - xs[0]) || 0.001).toFixed(4)}); } ${(((i + 1) * 100) / n - 3).toFixed(2)}% { transform: scaleX(${((xs[i] - xs[0]) / (xs[n - 1] - xs[0]) || 0.001).toFixed(4)}); }`).join(' ')} 100% { transform: scaleX(1); } }
    .pulso { animation: pulso 1.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes pulso { 0%,100% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.6); opacity: .25; } }${estiloAvatar}
  </style>
  <rect width="1200" height="370" rx="14" fill="${FUNDO}" stroke="${BORDA}"/>
  <rect width="1200" height="370" rx="14" fill="url(#brilho)"/>
  <text x="40" y="44" style="font: 700 14px ${SANS}; letter-spacing: 3px" fill="${APAGADO}">📖 MINHA HISTÓRIA · ${n} CENAS · ${ciclo}s</text>
  ${g}
  <line x1="${xs[0]}" y1="318" x2="${xs[n - 1]}" y2="318" stroke="${BORDA}" stroke-width="3"/>
  <line x1="${xs[0]}" y1="318" x2="${xs[n - 1]}" y2="318" stroke="url(#marca)" stroke-width="3" class="rastro"/>
  ${marcos}
  <g class="marcador">${avatar(xs[0] - 30, 238, 0.6, { andar: true })}<circle cx="${xs[0]}" cy="318" r="10" fill="${CIANO}" class="pulso"/><circle cx="${xs[0]}" cy="318" r="7" fill="${CIANO}"/></g>
</svg>
`, { extra: '.cena { opacity: 0 !important; } .ultima { opacity: 1 !important; } .rastro { transform: none !important; }' });
}

// ---------- ⚡ pulso da semana ----------

/** Mapa de calor das últimas semanas (as células acendem em sequência) com os números da semana ao lado. */
export function pulso({ dias, semana, mes, ativos, sequencia, ultimo, atualizado }) {
  const cores = [CARTAO, '#1D3F5E', AZUL, JAVA, LARANJA];
  const tam = 20;
  const passo = 24;
  const x0 = 40;
  const y0 = 56;
  const celulas = dias.map((d, i) => {
    const col = Math.floor(i / 7);
    const lin = new Date(`${d.data}T12:00:00Z`).getUTCDay();
    const ultimaCelula = i === dias.length - 1;
    return `<rect x="${x0 + col * passo}" y="${y0 + lin * passo}" width="${tam}" height="${tam}" rx="3" fill="${cores[d.nivel] ?? cores[0]}" class="cel${ultimaCelula ? ' hoje' : ''}" style="animation-delay:${(col * 0.06 + lin * 0.015).toFixed(2)}s"><title>${xml(d.data)}: ${d.qtd}</title></rect>`;
  }).join('\n    ');
  const semanas = Math.ceil(dias.length / 7);
  const xs = x0 + semanas * passo + 40;
  const cards = [
    ['🔥', sequencia, sequencia === 1 ? 'dia seguido' : 'dias seguidos', LARANJA],
    ['⚡', semana, 'contribuições em 7 dias', CIANO],
    ['📅', mes, 'contribuições em 30 dias', LARANJA],
    ['🗓️', ativos, 'dias ativos no mês', CIANO],
  ];
  const largCard = (1160 - xs) / 2 - 10;
  const blocos = cards.map(([ico, valor, rot, cor], i) => {
    const x = xs + (i % 2) * (largCard + 20);
    const y = 56 + Math.floor(i / 2) * 88;
    return `<g class="sobe" style="animation-delay:${(0.4 + i * 0.12).toFixed(2)}s">
      <rect x="${x}" y="${y}" width="${largCard}" height="72" rx="10" fill="${CARTAO}" stroke="${BORDA}"/>
      <rect x="${x}" y="${y + 10}" width="4" height="52" rx="2" fill="${cor}"/>
      <text x="${x + 18}" y="${y + 46}" font-size="22">${ico}</text>
      <text x="${x + 54}" y="${y + 48}" style="font: 800 38px ${MONO}" fill="${cor}">${valor}</text>
      <text x="${x + 54 + String(valor).length * 23 + 12}" y="${y + 46}" style="font: 500 15px ${SANS}" fill="#C9D1D9">${xml(rot)}</text>
    </g>`;
  }).join('\n  ');
  return finalizar(`${cabecalho(1200, 270, `Pulso da semana: ${sequencia} ${sequencia === 1 ? 'dia seguido' : 'dias seguidos'}, ${semana} contribuições em 7 dias, ${mes} em 30 dias, ${ativos} dias ativos no mês. Último commit ${ultimo}.`)}
  <style>
    .cel { opacity: 0; animation: acende .35s ease-out forwards; }
    @keyframes acende { from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: none; } }
    .cel { transform-box: fill-box; transform-origin: center; }
    .hoje { stroke: ${CIANO}; stroke-width: 2; animation: acende .35s ease-out forwards, piscaHoje 1.6s ease-in-out 2s infinite; }
    @keyframes piscaHoje { 0%,100% { stroke-opacity: 1; } 50% { stroke-opacity: .2; } }
    .sobe { opacity: 0; animation: sobeP .6s cubic-bezier(.2,.8,.2,1) forwards; }
    @keyframes sobeP { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .vivo { animation: vivo 1.4s ease-in-out infinite; }
    @keyframes vivo { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
  </style>
  <rect width="1200" height="270" rx="14" fill="${FUNDO}" stroke="${BORDA}"/>
  <circle cx="44" cy="31" r="5" fill="${LARANJA}" class="vivo"/>
  <text x="58" y="36" style="font: 700 14px ${SANS}; letter-spacing: 2px" fill="${TEXTO}">PULSO · ÚLTIMAS ${semanas} SEMANAS</text>
  ${celulas}
  ${blocos}
  <text x="${x0}" y="${y0 + 7 * passo + 20}" style="font: 400 12px ${SANS}" fill="${APAGADO}">menos</text>
  ${cores.map((c, k) => `<rect x="${x0 + 44 + k * 16}" y="${y0 + 7 * passo + 9}" width="12" height="12" rx="2" fill="${c}"/>`).join('')}
  <text x="${x0 + 44 + 5 * 16 + 4}" y="${y0 + 7 * passo + 20}" style="font: 400 12px ${SANS}" fill="${APAGADO}">mais</text>
  <text x="${xs}" y="246" style="font: 400 14px ${SANS}" fill="${APAGADO}">⏱️ Último commit <tspan fill="${TEXTO}" font-weight="700">${xml(ultimo)}</tspan> · atualizado em ${xml(atualizado)} (Brasília)</text>
</svg>
`);
}

// ---------- 🔢 números com dígitos que rolam ----------

function digitosRolando(valor, x, y, cor, atraso) {
  const s = String(valor);
  const larg = 26;
  return s.split('').map((ch, i) => {
    if (!/\d/.test(ch)) return `<text x="${x + i * larg}" y="${y}" class="num" fill="${cor}">${xml(ch)}</text>`;
    const d = Number(ch);
    const id = `c${x}_${y}_${i}`.replace(/\./g, '');
    const coluna = Array.from({ length: 10 }, (_, k) => `<text x="${x + i * larg}" y="${y + k * 52}" class="num" fill="${cor}">${k}</text>`).join('');
    return `<clipPath id="${id}"><rect x="${x + i * larg - 2}" y="${y - 44}" width="${larg + 2}" height="54"/></clipPath>
      <g clip-path="url(#${id})"><g class="rola" style="--alvo:${-d * 52}px; animation-delay:${(atraso + i * 0.12).toFixed(2)}s; animation-name: r${d}">${coluna}</g></g>`;
  }).join('\n      ');
}

export function numeros(itens) {
  const w = 1200;
  const col = w / itens.length;
  const cards = itens.map(([valor, rotulo, sub, cor], i) => {
    const largura = String(valor).length * 26;
    const x = Math.round(i * col + col / 2 - largura / 2);
    return `
    <g class="card" style="animation-delay:${(i * 0.15).toFixed(2)}s">
      <rect x="${i * col + 10}" y="18" width="${col - 20}" height="150" rx="12" fill="${CARTAO}" stroke="${BORDA}"/>
      <rect x="${i * col + 10}" y="18" width="${col - 20}" height="3" rx="1.5" fill="${cor}"/>
      ${digitosRolando(valor, x, 92, cor, 0.4 + i * 0.15)}
      <text x="${i * col + col / 2}" y="130" text-anchor="middle" class="rot">${xml(rotulo)}</text>
      <text x="${i * col + col / 2}" y="152" text-anchor="middle" class="sub">${xml(sub)}</text>
    </g>`;
  }).join('');
  const kf = Array.from({ length: 10 }, (_, d) => `@keyframes r${d} { 0% { transform: translateY(0); } 100% { transform: translateY(${-d * 52}px); } }`).join(' ');
  return finalizar(`${cabecalho(w, 186, `Kevin em números: ${itens.map(([v, r]) => `${v} ${r}`).join(', ')}`)}
  <style>
    .num { font: 800 44px ${MONO}; }
    .rot { font: 700 15px ${SANS}; fill: ${TEXTO}; }
    .sub { font: 400 12px ${SANS}; fill: ${APAGADO}; }
    .rola { animation-duration: 1.8s; animation-timing-function: cubic-bezier(.2,.9,.2,1); animation-fill-mode: both; }
    ${kf}
    .card { opacity: 0; animation: sobe .7s cubic-bezier(.2,.8,.2,1) forwards; }
    @keyframes sobe { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  </style>
  ${cards}
</svg>
`, { extra: '.rola { transform: translateY(var(--alvo)) !important; }' });
}

// ---------- 🔘 botões ----------

export function botao(texto, { icone = '', cor = CIANO, largura = 260, destaque = false, sub = '' } = {}) {
  const h = sub ? 64 : 46;
  // Botão de uma linha mede o próprio texto (~8px por caractere em 15px bold) para a seta não encostar.
  if (!sub) largura = 22 + (icone ? 24 : 0) + Math.round(texto.length * 8.2) + 34;
  return finalizar(`${cabecalho(largura, h, texto + (sub ? `: ${sub}` : ''))}
  <defs>${gradientes}
    <linearGradient id="brilho" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="forma"><rect x="1" y="1" width="${largura - 2}" height="${h - 2}" rx="${h / 2 - 1}"/></clipPath>
  </defs>
  <style>
    .brilho { animation: passa 3.2s ease-in-out infinite; }
    @keyframes passa { 0% { transform: translateX(-${largura}px); } 60%,100% { transform: translateX(${largura}px); } }
    .seta { animation: seta 1.4s ease-in-out infinite; }
    @keyframes seta { 0%,100% { transform: translateX(0); } 50% { transform: translateX(4px); } }
  </style>
  <g clip-path="url(#forma)">
    <rect width="${largura}" height="${h}" fill="${destaque ? CARTAO : FUNDO}"/>
    <rect width="${largura}" height="${h}" fill="${destaque ? 'url(#marca)' : cor}" opacity="${destaque ? 0.14 : 0.12}"/>
    <rect class="brilho" width="${Math.round(largura / 2)}" height="${h}" fill="url(#brilho)"/>
  </g>
  <rect x="1" y="1" width="${largura - 2}" height="${h - 2}" rx="${h / 2 - 1}" fill="none" stroke="${destaque ? 'url(#marca)' : cor}" stroke-width="1.5"/>
  <text x="22" y="${sub ? 29 : 29}" style="font: 700 15px ${SANS}" fill="${TEXTO}">${icone ? `${icone}  ` : ''}${xml(texto)}</text>
  ${sub ? `<text x="22" y="49" style="font: 400 12px ${SANS}" fill="${destaque ? '#C9D1D9' : APAGADO}">${xml(sub)}</text>` : ''}
  <text x="${largura - 30}" y="${sub ? 38 : 29}" style="font: 700 16px ${SANS}" fill="${cor}" class="seta">›</text>
</svg>
`);
}

// ---------- 💻 IDE com a classe Kevin ----------

export function ide(linhas) {
  const altura = 70 + linhas.length * 24 + 24;
  const realce = (l) => xml(l)
    .replace(/(&quot;[^&]*?&quot;)/g, '<tspan fill="#a5d6ff">$1</tspan>')
    .replace(/\b(public|class|extends|implements|return|String|List)\b/g, '<tspan fill="#ff7b72">$1</tspan>')
    .replace(/(@Override)/g, '<tspan fill="${DOCKER}">$1</tspan>')
    .replace(/\b(Kevin|Developer|AprendizContinuo)\b/g, '<tspan fill="${CIANO}">$1</tspan>');
  const corpo = linhas.map((l, i) => `<text x="64" y="${74 + i * 24}" class="cod ln" style="animation-delay:${(0.4 + i * 0.12).toFixed(2)}s" xml:space="preserve">${realce(l)}</text>
    <text x="40" y="${74 + i * 24}" text-anchor="end" class="num ln" style="animation-delay:${(0.4 + i * 0.12).toFixed(2)}s">${i + 1}</text>`).join('\n    ');
  const ult = linhas.length;
  return finalizar(`${cabecalho(1200, altura, 'Classe Java Kevin: nome, cidade, experiência anterior, nível, foco, aprendizado e próximo passo')}
  <style>
    .cod { font: 400 16px ${MONO}; fill: #C9D1D9; }
    .num { font: 400 13px ${MONO}; fill: #484f58; }
    .ln { opacity: 0; animation: mostra .25s ease-out forwards; }
    @keyframes mostra { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: none; } }
    .cursor { animation: pisca 1s step-end infinite; }
    @keyframes pisca { 50% { opacity: 0; } }
  </style>
  <rect width="1200" height="${altura}" rx="12" fill="${FUNDO}" stroke="${BORDA}"/>
  <rect width="1200" height="38" rx="12" fill="${CARTAO}"/><rect y="26" width="1200" height="12" fill="${CARTAO}"/>
  <circle cx="22" cy="19" r="6" fill="#F85149"/><circle cx="42" cy="19" r="6" fill="${JAVA}"/><circle cx="62" cy="19" r="6" fill="${VERDE}"/>
  <rect x="90" y="8" width="130" height="30" rx="6" fill="${FUNDO}"/>
  <text x="104" y="28" style="font: 600 13px ${SANS}" fill="${TEXTO}">☕ Kevin.java</text>
  <text x="1180" y="25" text-anchor="end" style="font: 400 12px ${SANS}" fill="${APAGADO}">Java 25 · UTF-8 · LF</text>
  ${corpo}
  <rect x="64" y="${74 + (ult - 1) * 24 + 8}" width="9" height="3" fill="${CIANO}" class="cursor"/>
</svg>
`);
}

// ---------- ➖ divisor ----------

export function divisor() {
  return finalizar(`${cabecalho(1200, 14, 'Divisor decorativo em gradiente do laranja ao azul')}
  <defs>${gradientes}
    <radialGradient id="luz"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="${CIANO}" stop-opacity=".8"/><stop offset="1" stop-color="${CIANO}" stop-opacity="0"/></radialGradient>
  </defs>
  <style>
    .luz { animation: corre 4.5s ease-in-out infinite; }
    @keyframes corre { 0% { transform: translateX(-60px); } 100% { transform: translateX(1260px); } }
  </style>
  <rect y="6" width="1200" height="2" rx="1" fill="url(#marca)" opacity=".85"/>
  <ellipse class="luz" cx="0" cy="7" rx="60" ry="6" fill="url(#luz)"/>
</svg>
`);
}

// ---------- 📣 chamada final ----------

export function chamada() {
  return finalizar(`${cabecalho(1200, 210, 'Vamos conversar? Desenvolvedor Java backend, ex-Zup Innovation (2022–2026, serviço para o Itaú), 4+ anos de experiência, aberto a propostas remotas, presenciais ou híbridas, com início imediato. Clique para falar comigo no LinkedIn.')}
  <defs>${gradientes}
    <radialGradient id="g1" cx=".2" cy=".3" r=".7"><stop offset="0" stop-color="${JAVA}" stop-opacity=".30"/><stop offset="1" stop-color="${JAVA}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx=".85" cy=".8" r=".6"><stop offset="0" stop-color="${AZUL}" stop-opacity=".34"/><stop offset="1" stop-color="${AZUL}" stop-opacity="0"/></radialGradient>
  </defs>
  <style>
    .onda { animation: onda 2.4s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes onda { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(1.35); opacity: 0; } }
    .entra { opacity: 0; animation: entra .8s cubic-bezier(.2,.8,.2,1) forwards; }
    @keyframes entra { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
${estiloAvatar}
  </style>
  <rect width="1200" height="210" rx="16" fill="${FUNDO}" stroke="${BORDA}"/>
  <rect width="1200" height="210" rx="16" fill="url(#g1)"/><rect width="1200" height="210" rx="16" fill="url(#g2)"/>
  ${avatar(44, 46, 1.05, { acenar: true })}
  <text x="180" y="88" class="entra" style="font: 800 34px ${SANS}; animation-delay:.2s" fill="#fff">Vamos conversar?</text>
  <text x="182" y="120" class="entra" style="font: 400 16px ${SANS}; animation-delay:.4s" fill="#C9D1D9">Desenvolvedor Java backend · ex-Zup Innovation (2022–2026, serviço para o Itaú)</text>
  <text x="182" y="146" class="entra" style="font: 400 14px ${SANS}; animation-delay:.6s" fill="#C9D1D9">4+ anos de experiência · aberto a propostas: remoto, presencial ou híbrido · início imediato</text>
  <text x="182" y="172" class="entra" style="font: 400 13px ${SANS}; animation-delay:.8s" fill="${APAGADO}">Java · Spring Boot · APIs REST · JPA · Testes · CI/CD</text>
  <g transform="translate(870 70)">
    <rect width="290" height="64" rx="32" fill="none" stroke="${LARANJA}" stroke-width="2" class="onda"/>
    <rect width="290" height="64" rx="32" fill="${CARTAO}"/>
    <rect width="290" height="64" rx="32" fill="url(#marca)" opacity=".18"/>
    <rect x="1" y="1" width="288" height="62" rx="31" fill="none" stroke="url(#marca)" stroke-width="2"/>
    <text x="145" y="40" text-anchor="middle" style="font: 700 18px ${SANS}" fill="${TEXTO}">Falar no LinkedIn  ›</text>
  </g>
</svg>
`);
}

// ---------- 🧩 competências (cards) ----------

const ICONES_COMPETENCIA = [
  [/API REST/i, '🌐'], [/JPA/i, '🗃️'], [/Testes unit/i, '🧪'], [/Transa/i, '🔒'], [/API externa/i, '🔌'], [/Logs/i, '🔎'],
  [/CI\/CD/i, '⚙️'], [/Git Flow/i, '🌿'], [/NoSQL/i, '🍃'], [/Migra/i, '🛫'], [/Autentica/i, '🛡️'], [/banco real/i, '🐳'],
  [/nuvem/i, '☁️'], [/Ingl/i, '🗣️'], [/Mensageria/i, '📨'],
];

// Quebra o texto em até `max` linhas de no máximo `largura` caracteres (o SVG não quebra linha sozinho).
function quebrar(texto, largura, max) {
  const linhas = [''];
  for (const palavra of texto.split(' ')) {
    const atual = linhas[linhas.length - 1];
    if ((atual + ' ' + palavra).trim().length <= largura) linhas[linhas.length - 1] = (atual + ' ' + palavra).trim();
    else if (linhas.length < max) linhas.push(palavra);
    else { linhas[linhas.length - 1] = `${atual.slice(0, largura - 1)}…`; break; }
  }
  return linhas;
}

/** Grade de cards das competências de Pleno: cada card entra em sequência; praticada brilha, em andamento pulsa. */
export function competencias(itens) {
  const COLUNAS = 3, W = 376, H = 104, GAP = 16, TOPO = 78;
  const linhas = Math.ceil(itens.length / COLUNAS);
  const altura = TOPO + linhas * (H + GAP) + 6;
  const cor = { praticada: VERDE, andamento: DOCKER, planejada: APAGADO };
  const selo = { praticada: '✅ praticada', andamento: '🔄 em andamento', planejada: '⏳ planejada' };
  const praticadas = itens.filter((i) => i.status === 'praticada').length;
  const cards = itens.map((item, n) => {
    const x = 16 + (n % COLUNAS) * (W + GAP);
    const y = TOPO + Math.floor(n / COLUNAS) * (H + GAP);
    const icone = ICONES_COMPETENCIA.find(([re]) => re.test(item.nome))?.[1] ?? '⭐';
    const evidencia = (semDemo(item.evidencia) || (item.status === 'planejada' ? 'próximo ciclo' : 'em andamento'))
      .replace(/`/g, '').split(' · ')[0].replace(/\s*\(.*$/, '');
    const nome = quebrar(item.nome, 34, 2);
    const c = cor[item.status] ?? APAGADO;
    const tracejado = item.status === 'planejada' ? ' stroke-dasharray="6 5"' : '';
    return `  <g class="card" style="animation-delay:${(0.15 + n * 0.09).toFixed(2)}s">
    <rect x="${x}" y="${y}" width="${W}" height="${H}" rx="12" fill="${CARTAO}" stroke="${c}" stroke-opacity=".55"${tracejado}/>
    <rect x="${x}" y="${y + 14}" width="4" height="${H - 28}" rx="2" fill="${c}"${item.status === 'andamento' ? ' class="pulsa"' : ''}/>
    ${item.status === 'praticada' ? `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="12" fill="url(#brilho)" class="brilho" style="animation-delay:${(1.6 + n * 0.25).toFixed(2)}s"/>
    <g transform="translate(${x + W - 26} ${y + 24})"><circle r="11" fill="${VERDE}" fill-opacity=".14" stroke="${VERDE}" stroke-opacity=".6"/><path class="check" d="M-5 0.5 L-1.5 4 L5.5 -4" pathLength="14" fill="none" stroke="${VERDE}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:${(0.6 + n * 0.12).toFixed(2)}s"/></g>` : ''}
    <text x="${x + 20}" y="${y + 36}" style="font: 24px ${SANS}">${icone}</text>
    ${nome.map((l, i) => `<text x="${x + 58}" y="${y + 30 + i * 19}" style="font: 600 15px ${SANS}" fill="${TEXTO}">${xml(l)}</text>`).join('\n    ')}
    <text x="${x + 58}" y="${y + 84}" style="font: 400 12.5px ${SANS}" fill="${APAGADO}">${xml(quebrar(evidencia, 30, 1)[0])}</text>
    <text x="${x + W - 14}" y="${y + 84}" text-anchor="end" style="font: 600 12px ${SANS}" fill="${c}">${selo[item.status] ?? ''}</text>
  </g>`;
  });
  return finalizar(`${cabecalho(1200, altura, `Competências de Pleno: ${praticadas} de ${itens.length} praticadas. ${itens.map((i) => `${i.nome} (${i.status})`).join('; ')}`)}
  <defs>${gradientes}
    <linearGradient id="brilho" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".09"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  </defs>
  <style>
    .card { opacity: 0; animation: entra .6s cubic-bezier(.2,.8,.2,1) forwards; }
    @keyframes entra { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
    .brilho { opacity: 0; animation: brilho 6s ease-in-out infinite; }
    @keyframes brilho { 0%, 70%, 100% { opacity: 0; } 80% { opacity: 1; } }
    .check { stroke-dasharray: 14; stroke-dashoffset: 14; animation: traca .7s ease-out forwards; }
    @keyframes traca { to { stroke-dashoffset: 0; } }
    .pulsa { animation: pulsa 1.8s ease-in-out infinite; }
    @keyframes pulsa { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
    .barra { transform: scaleX(0); transform-box: fill-box; transform-origin: left; animation: cresce 2s cubic-bezier(.2,.8,.2,1) .2s forwards; }
    @keyframes cresce { to { transform: scaleX(1); } }
  </style>
  <rect width="1200" height="${altura}" rx="16" fill="${FUNDO}" stroke="${BORDA}"/>
  <text x="18" y="38" style="font: 800 22px ${SANS}" fill="${TEXTO}">🧩 Competências de Pleno</text>
  <text x="18" y="60" style="font: 400 13px ${SANS}" fill="${APAGADO}">cada uma com evidência em projeto público · ✅ praticada · 🔄 em andamento · ⏳ planejada</text>
  <rect x="860" y="30" width="320" height="12" rx="6" fill="${C.trilho}"/>
  <rect x="860" y="30" width="${Math.round((320 * praticadas) / itens.length)}" height="12" rx="6" fill="url(#marca)" class="barra"/>
  <text x="1180" y="62" text-anchor="end" style="font: 700 14px ${SANS}" fill="${CIANO}">${praticadas} / ${itens.length} praticadas</text>
${cards.join('\n')}
</svg>
`);
}

// ---------- 📓 cabeçalho de capítulo e de página do caderno ----------

/**
 * Faixa animada de capítulo (README) ou de página (caderno): "prompt" ciano com cursor piscando, título, posição
 * ("Cap. 03 de 06" / "Página 3 de 5") com barra de progresso que enche e uma linha de gradiente (laranja → azul Java)
 * onde passa um brilho. Tema claro/escuro dentro do SVG, com texto sempre acima de 4,5:1.
 * `segmentos` desenha a barra em pedaços (páginas do caderno); sem ele, a barra é contínua (capítulos do README).
 */
function faixa({ titulo, posicao, atual, total, rotuloAria, segmentos = false }) {
  const LARG = 150;
  const barra = segmentos
    ? Array.from({ length: total }, (_, k) => {
        const w = (LARG - (total - 1) * 4) / total;
        const x = 1030 + k * (w + 4);
        return `<rect x="${x.toFixed(1)}" y="21" width="${w.toFixed(1)}" height="8" rx="4" class="trilho"/>${k < atual ? `<rect x="${x.toFixed(1)}" y="21" width="${w.toFixed(1)}" height="8" rx="4" fill="url(#cre)" class="seg" style="animation-delay:${(0.2 + k * 0.15).toFixed(2)}s"/>` : ''}`;
      }).join('\n  ')
    : `<rect x="1030" y="21" width="${LARG}" height="8" rx="4" class="trilho"/><rect x="1030" y="21" width="${Math.max(6, Math.round((LARG * atual) / total))}" height="8" rx="4" fill="url(#cre)" class="enche"/>`;
  return finalizar(`${cabecalho(1200, 56, rotuloAria)}
  <defs>
    <linearGradient id="cre" x1="0" x2="1"><stop class="g1" offset="0"/><stop class="g2" offset="1"/></linearGradient>
    <linearGradient id="brilho" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="fio"><rect x="0" y="52" width="1200" height="3"/></clipPath>
  </defs>
  <style>
    .fundo { fill: ${FUNDO}; stroke: ${BORDA}; }
    .titulo { fill: ${TEXTO}; }
    .leve { fill: ${APAGADO}; }
    .prompt { fill: ${CIANO}; }
    .trilho { fill: ${C.trilho}; }
    .g1 { stop-color: ${JAVA}; } .g2 { stop-color: ${AZUL}; }
    @media (prefers-color-scheme: light) {
      .fundo { fill: #F6F8FA; stroke: #D0D7DE; }
      .titulo { fill: #1F2328; }
      .leve { fill: #59636E; }
      .prompt { fill: #2B5F8F; }
      .trilho { fill: #D8DEE4; }
      .g1 { stop-color: #B45309; } .g2 { stop-color: #2B5F8F; }
    }
    .cursor { animation: pisca 1.1s step-end infinite; }
    @keyframes pisca { 50% { opacity: 0; } }
    .entra { opacity: 0; animation: entra .7s cubic-bezier(.2,.8,.2,1) forwards; }
    @keyframes entra { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: none; } }
    .enche, .seg { transform-box: fill-box; transform-origin: left; transform: scaleX(0); animation: enche 1.2s cubic-bezier(.2,.8,.2,1) .3s forwards; }
    @keyframes enche { to { transform: scaleX(1); } }
    .passa { animation: passa 4.2s ease-in-out infinite; }
    @keyframes passa { 0% { transform: translateX(-300px); } 65%, 100% { transform: translateX(1500px); } }
  </style>
  <rect x=".5" y=".5" width="1199" height="55" rx="10" class="fundo"/>
  <rect x="0" y="52" width="1200" height="3" fill="url(#cre)"/>
  <g clip-path="url(#fio)"><rect class="passa" x="0" y="52" width="300" height="3" fill="url(#brilho)"/></g>
  <text x="26" y="35" class="prompt" style="font: 700 22px ${MONO}">❯</text>
  <text x="58" y="35" class="titulo entra" style="font: 800 21px ${SANS}">${xml(titulo)}<tspan class="prompt cursor" style="font-family: ${MONO}"> ▌</tspan></text>
  <text x="1018" y="31" text-anchor="end" class="leve" style="font: 600 14px ${SANS}">${xml(posicao)}</text>
  ${barra}
</svg>
`, { extra: '.passa { display: none; }' });
}

/** Faixa de capítulo do README: "Cap. 03 de 06 · Estudando agora" com a barra de progresso do perfil. */
export function secao(indice, total, caminho, titulo) {
  const cap = String(indice + 1).padStart(2, '0');
  const tot = String(total).padStart(2, '0');
  return faixa({
    titulo: `Cap. ${cap} · ${titulo}`,
    posicao: `capítulo ${cap} de ${tot}`,
    atual: indice + 1,
    total,
    rotuloAria: `Capítulo ${indice + 1} de ${total}: ${titulo}`,
  });
}

/** Faixa de página do caderno: "Página 3 de 5" com cinco segmentos de progresso. */
export function paginaCaderno(pagina, total, titulo) {
  return faixa({
    titulo,
    posicao: `Página ${pagina} de ${total}`,
    atual: pagina,
    total,
    segmentos: true,
    rotuloAria: `Página ${pagina} de ${total}: ${titulo}`,
  });
}

// ---------- 🔘 lista dos botões do perfil (fonte única: svgs e o gerador do README usam esta lista) ----------

export const BOTOES = {
  // Larguras pensadas para caber 5 botões por linha na coluna do perfil (~830px).
  'trilhas.svg': ['Trilhas', { icone: '🎮', largura: 128 }],
  'ao-vivo.svg': ['Ao vivo', { icone: '📡', largura: 132 }],
  'historia.svg': ['Trajetória', { icone: '🧭', largura: 148 }],
  'rkf-bank.svg': ['RKF Bank', { icone: '🏦', largura: 150, destaque: true }],
  'barbearia.svg': ['Barbearia', { icone: '✂️', largura: 156, destaque: true }],
  'projetos.svg': ['Projetos', { icone: '🗂️', largura: 138 }],
  'pleno.svg': ['Pleno', { icone: '📈', largura: 112 }],
  'roadmap.svg': ['Roadmap', { icone: '🎯', largura: 142 }],
  'stack.svg': ['Stack', { icone: '🛠️', largura: 118 }],
  'perguntas.svg': ['Perguntas', { icone: '💬', largura: 148 }],
  'formacao.svg': ['Formação', { icone: '🎓', largura: 146 }],
  'trilha-recrutador.svg': ['Sou recrutador(a) e tenho 1 minuto', { icone: '💼', largura: 400, destaque: true, sub: 'Quem sou, melhor projeto, stack e contato' }],
  'trilha-dev.svg': ['Sou dev e quero ver código', { icone: '👩‍💻', largura: 400, cor: DOCKER, sub: 'Roteiro de leitura do mais simples ao mais completo' }],
  'trilha-iniciante.svg': ['Também estou começando na área', { icone: '🌱', largura: 400, cor: VERDE, sub: 'O caminho que funcionou para mim' }],
  'ver-codigo.svg': ['Ver código', { icone: '📂', largura: 170, cor: DOCKER }],
  'ler-readme.svg': ['Ler o README', { icone: '📖', largura: 190 }],
  'linkedin.svg': ['Chamar no LinkedIn', { icone: '📩', largura: 240, destaque: true }],
  'email.svg': ['Enviar e-mail', { icone: '✉️', largura: 190, cor: DOCKER }],
};

// ---------- 👋 avatar com balão e foto de conta ----------

const TEXTO_BALAO = 'Oi! Eu sou o Kevin, dev Java backend. Osasco/SP, Júnior ou Pleno, remoto, presencial ou híbrido, início imediato';

/** Avatar acenando com balão de fala (assets/avatar-acenando.svg). Fundo claro, texto escuro, borda laranja → azul Java. */
export function avatarAcenando() {
  return finalizar(`${cabecalho(640, 240, `Avatar do Kevin acenando: ${TEXTO_BALAO}`)}
  <defs>${assinatura('cre', { de: '#E76F00', ate: '#3A75B0' })}</defs>
  <style>
    .balao { transform-box: fill-box; transform-origin: 0% 60%; animation: balao .7s cubic-bezier(.2,.8,.2,1) .2s both; }
    @keyframes balao { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: none; } }
    .a { font: 800 26px ${SANS}; fill: #0d1117; }
    .b { font: 400 13px ${SANS}; fill: #4A545F; }${estiloAvatar}
  </style>
  <g class="balao">
    <path d="M232 112 L214 126 L232 134 Z" fill="#ffffff" stroke="#E76F00" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="232" y="52" width="388" height="144" rx="20" fill="#ffffff" stroke="url(#cre)" stroke-width="3"/>
    <rect x="231" y="114" width="4" height="18" fill="#ffffff"/>
    <text x="258" y="98" class="a">Oi! Eu sou o Kevin,</text>
    <text x="258" y="132" class="a">dev Java backend 👋</text>
    <text x="258" y="160" class="b">Osasco/SP · Júnior ou Pleno</text>
    <text x="258" y="180" class="b">remoto, presencial ou híbrido · início imediato</text>
  </g>
  ${avatar(28, 22, 1.75, { acenar: true })}
</svg>
`);
}

/** Foto de conta 460x460: rosto e busto em fundo escuro tech (grade, circuito e trechos de terminal discretos). */
export function avatarFoto() {
  const tx = texturaTech(460, 460, C, 'ft', { trechos: 7 });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="460" viewBox="0 0 460 460" role="img" aria-label="Foto do Kevin: rosto e busto do avatar, de óculos e camisa social branca, em fundo escuro com grade e circuito">
  <title>Foto do Kevin</title>
  <desc>Rosto e busto do avatar do Kevin, de óculos e camisa social branca, em fundo escuro com grade e circuito.</desc>
  <!-- Gerado por scripts/avatar.mjs (função avatarFoto em scripts/svgs.mjs). Não edite à mão. -->
  <defs>
    ${tx.defs}
    <radialGradient id="luzS" cx=".3" cy=".25" r=".7"><stop offset="0" stop-color="${JAVA}" stop-opacity=".30"/><stop offset="1" stop-color="${JAVA}" stop-opacity="0"/></radialGradient>
    <radialGradient id="luzD" cx=".85" cy=".9" r=".7"><stop offset="0" stop-color="${AZUL}" stop-opacity=".40"/><stop offset="1" stop-color="${AZUL}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="460" height="460" fill="${FUNDO}"/>
  <rect width="460" height="460" fill="url(#luzS)"/><rect width="460" height="460" fill="url(#luzD)"/>
  ${tx.corpo}
  ${avatar(10, -44, 4.4)}
</svg>
`;
}
