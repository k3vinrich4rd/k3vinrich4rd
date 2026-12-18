// Como executar: não roda sozinho; é importado pelos scripts que geram SVG (svgs, visuais, banner, cursos, destaques).
// Rodado por: Action "Atualizar README", via atualizar-readme.mjs, ou à mão (scripts/caderno-svgs.mjs, scripts/destaques.mjs).
// Paleta "crepúsculo tech" do perfil, o gradiente de assinatura (ciano → violeta) e o acabamento de acessibilidade
// de todo SVG: <title>, <desc> e a regra que desliga a animação para quem pede menos movimento.
import { xml } from './lib.mjs';

/** Cores do tema escuro (padrão do perfil). Texto em fundo escuro passa de 4,5:1 (principal 15:1, secundário 6:1). */
export const ESCURO = {
  fundo: '#0D1117', cartao: '#161B22', borda: '#30363D', trilho: '#21262D',
  texto: '#E6EDF3', apagado: '#8B949E',
  ciano: '#22D3EE', violeta: '#A78BFA', violetaFill: '#8B5CF6', verde: '#3FB950',
};

/** Equivalentes claros, escurecidos para dar 4,5:1 (ou mais) sobre #FFFFFF e #F6F8FA. */
export const CLARO = {
  fundo: '#FFFFFF', cartao: '#F6F8FA', borda: '#D0D7DE', trilho: '#E6EAEF',
  texto: '#1F2328', apagado: '#59636E',
  ciano: '#0E7490', violeta: '#6D28D9', violetaFill: '#6D28D9', verde: '#1A7F37',
};

export const SANS = "'Segoe UI', Ubuntu, 'Helvetica Neue', Arial, sans-serif";
export const MONO = "Consolas, 'Fira Code', 'JetBrains Mono', Menlo, monospace";

/** Gradiente de assinatura: o céu do fim de tarde, do ciano ao violeta. `id` evita colisão dentro do SVG. */
export const crepusculo = (id = 'marca', { ciano = ESCURO.ciano, violeta = ESCURO.violetaFill } = {}) =>
  `<linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${ciano}"/><stop offset="1" stop-color="${violeta}"/></linearGradient>`;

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
  if (rotulo && !/<title>/.test(s)) {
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
