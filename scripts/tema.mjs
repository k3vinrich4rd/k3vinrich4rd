// Como executar: não roda sozinho; é importado pelos scripts que geram SVG (svgs, visuais, banner, cursos, destaques).
// Rodado por: Action "Atualizar README", via atualizar-readme.mjs, ou à mão (scripts/caderno-svgs.mjs, scripts/destaques.mjs).
// Paleta "cara de tech" do perfil (cores das tecnologias que o Kevin usa: Spring, Docker, Java, PostgreSQL), o gradiente de
// assinatura (Spring → Docker), a textura de fundo (grade, circuito e trechos de terminal) e o acabamento de acessibilidade
// de todo SVG: <title>, <desc> e a regra que desliga a animação para quem pede menos movimento.
import { xml } from './lib.mjs';

/**
 * Cores do tema escuro (padrão do perfil). Texto em fundo escuro passa de 4,5:1 (principal 15:1, secundário 6:1).
 * Papéis: spring = principal (Spring #6DB33F), docker = secundária (Docker #2496ED), java = só detalhe pequeno
 * (chips, ícones, pontos; nunca fundo grande), postgres = terciária (PostgreSQL), ciano = realce de código.
 */
export const ESCURO = {
  fundo: '#0D1117', cartao: '#161B22', borda: '#30363D', trilho: '#21262D',
  texto: '#E6EDF3', apagado: '#8B949E',
  ciano: '#6FA3C7', spring: '#6DB33F', docker: '#2496ED', java: '#E76F00', postgres: '#4F8CC9', verde: '#3FB950',
  laranja: '#F89820', azul: '#3A75B0', azulJava: '#5382A1', aws: '#FF9900',
};

/** Equivalentes claros, escurecidos para dar 4,5:1 (ou mais) sobre #FFFFFF e #F6F8FA. */
export const CLARO = {
  fundo: '#FFFFFF', cartao: '#F6F8FA', borda: '#D0D7DE', trilho: '#E6EAEF',
  texto: '#1F2328', apagado: '#59636E',
  ciano: '#2B5F8F', spring: '#3B7A1E', docker: '#0B63B5', java: '#B45309', postgres: '#336791', verde: '#1A7F37',
  laranja: '#B45309', azul: '#2B5F8F', azulJava: '#2B5F8F', aws: '#B45309',
};

export const SANS = "'Segoe UI', Ubuntu, 'Helvetica Neue', Arial, sans-serif";
export const MONO = "Consolas, 'Fira Code', 'JetBrains Mono', Menlo, monospace";

/** Gradiente de assinatura: do laranja Java ao azul Java. `id` evita colisão dentro do SVG. */
export const assinatura = (id = 'marca', { de = ESCURO.java, ate = ESCURO.azul } = {}) =>
  `<linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${de}"/><stop offset="1" stop-color="${ate}"/></linearGradient>`;

const TRECHOS = [
  '$ docker compose up -d', '@RestController', 'mvn verify', 'SELECT * FROM tb_conta;', '@Transactional',
  'HTTP/1.1 201 Created', 'git push origin develop', 'BigDecimal saldo;', '@DataJpaTest', 'BUILD SUCCESS',
  'FROM eclipse-temurin:25', 'spring.jpa.open-in-view=false',
];

/**
 * Fundo "com cara de tech": grade fina, trilhas de circuito com nós e trechos de código/terminal em mono, tudo com
 * opacidade baixa (≤ 0,08) para nunca atrapalhar a leitura. Devolve `defs` (padrão da grade) e `corpo` (camadas),
 * para colar dentro do <svg>. `w`/`h` = tamanho; `T` = tema; `id` evita colisão de ids.
 */
export function texturaTech(w, h, T = ESCURO, id = 'tx', { trechos = 5, grade = true } = {}) {
  const claro = T.fundo === '#FFFFFF';
  const op = claro ? 0.05 : 0.06;
  const trilhas = [];
  const nos = [];
  for (let i = 0; i < 4; i++) {
    const y = Math.round(h * (0.16 + i * 0.24) / 20) * 20;
    const x0 = Math.round((w * (0.55 + (i % 2) * 0.12)) / 20) * 20;
    const x1 = Math.min(w - 20, x0 + 140 + i * 40);
    const dy = i % 2 ? 40 : -40;
    trilhas.push(`M${x0} ${y} H${x0 + 60} L${x0 + 100} ${y + dy} H${x1}`);
    nos.push(`<circle cx="${x0}" cy="${y}" r="3"/><circle cx="${x1}" cy="${y + dy}" r="3"/>`);
  }
  const linhas = Array.from({ length: trechos }, (_, i) => {
    const x = 20 + ((i * 211) % Math.max(60, w - 240));
    const y = 28 + ((i * 97) % Math.max(40, h - 40));
    return `<text x="${x}" y="${y}">${xml(TRECHOS[(i * 5) % TRECHOS.length])}</text>`;
  }).join('');
  return {
    defs: `<pattern id="${id}-grade" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="${T.ciano}" stroke-opacity="${op}" stroke-width="1"/></pattern>`,
    corpo: `<g aria-hidden="true">
    ${grade ? `<rect width="${w}" height="${h}" fill="url(#${id}-grade)"/>` : ''}
    <g fill="none" stroke="${T.java}" stroke-opacity="${op}" stroke-width="1.5">${trilhas.map((d) => `<path d="${d}"/>`).join('')}</g>
    <g fill="${T.java}" fill-opacity="${op}">${nos.join('')}</g>
    <g font-family="${MONO}" font-size="12" fill="${T.texto}" fill-opacity="${op}">${linhas}</g>
  </g>`,
  };
}

const PADRAO_REDUZIR = '@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }';

/**
 * Regras que devolvem o estado final aos elementos que só aparecem por animação (opacity:0, scaleX(0), clip-path...).
 * Sem isso, ao desligar a animação eles ficariam invisíveis.
 */
function estadoFinal(css) {
  const out = [];
  for (const [, seletor, corpo] of css.matchAll(/([^{}@]+?)\{([^{}]*)\}/g)) {
    const sel = seletor.trim();
    if (!sel || /^(\d|from\b|to\b)/.test(sel) || /^@/.test(sel)) continue;
    if (!/animation/.test(corpo)) continue;
    const regras = [];
    if (/(^|[;\s])opacity:\s*0\s*(;|$)/.test(corpo)) regras.push('opacity: 1 !important');
    if (/scaleX\(0\)|scale\(0\)/.test(corpo)) regras.push('transform: none !important');
    if (/clip-path:\s*inset/.test(corpo)) regras.push('clip-path: none !important');
    if (/stroke-dashoffset/.test(corpo)) regras.push('stroke-dashoffset: 0 !important');
    if (regras.length) out.push(`${sel} { ${regras.join('; ')}; }`);
  }
  return out;
}

/**
 * Acabamento de acessibilidade de um SVG:
 *  - garante role="img" e coloca <title> (curto) e <desc> (texto completo) a partir do aria-label;
 *  - se o SVG tem animação, acrescenta a regra prefers-reduced-motion (animation: none) e o estado final dos itens
 *    que nasciam invisíveis. `extra` recebe CSS próprio para o modo "menos movimento".
 */
export function finalizar(svg, { extra = '' } = {}) {
  let s = svg;
  const raiz = /<svg\b[^>]*>/.exec(s);
  if (!raiz) return s;
  let tag = raiz[0];
  const rotulo = /aria-label="([^"]*)"/.exec(tag)?.[1];
  if (!/\brole=/.test(tag)) tag = tag.replace('<svg', '<svg role="img"');
  s = s.replace(raiz[0], tag);
  if (rotulo && !/<svg\b[^>]*>\s*(<!--[\s\S]*?-->\s*)?<title>/.test(s)) {
    const curto = rotulo.split(/[.:]/)[0].trim().slice(0, 90);
    s = s.replace(tag, `${tag}\n  <title>${curto}</title>\n  <desc>${rotulo}</desc>`);
  }
  if (/@keyframes|animation/.test(s) && !/prefers-reduced-motion/.test(s)) {
    const estilos = [...s.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
    const bloco = `${PADRAO_REDUZIR}\n    @media (prefers-reduced-motion: reduce) {\n${[...estadoFinal(estilos), extra].filter(Boolean).map((r) => `      ${r}`).join('\n')}\n    }`;
    if (/<\/style>/.test(s)) s = s.replace(/<\/style>(?![\s\S]*<\/style>)/, `    ${bloco}\n  </style>`);
    else s = s.replace(/(<title>[\s\S]*?<\/desc>|<svg\b[^>]*>)/, `$1\n  <style>\n    ${bloco}\n  </style>`);
  }
  return s;
}

/** Cabeçalho comum: <svg> com role e aria-label (o <title>/<desc> entram em finalizar). */
export const abrir = (w, h, rotulo, geradoPor) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${xml(rotulo)}">
  <!-- Gerado por ${geradoPor}. Não edite à mão. -->`;
