// Como executar: GITHUB_TOKEN=... node scripts/painel.mjs <usuario> <cobrinha.svg> <saida.svg>
// Rodado por: Action "Gerar cobrinha" (.github/workflows/snake.yml), depois da cobrinha; o SVG vai para a branch "output".
// Painel "Meu ano em código": ofensiva, números do período, contribuições em 3D e a cobrinha, em um SVG só.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { ESCURO as T, SANS } from './tema.mjs';

// [topo, lateral esquerda, lateral direita] por faixa de contribuições no dia
const CORES = [['#21262D'], ['#2B5F8F', '#18344F', '#20476B'], ['#5B9BD0', '#325572', '#44749C'], ['#E76F00', '#7F3D00', '#AD5300'], ['#F8B25A', '#886231', '#BA8543']];
const FAIXAS = ['0', '1 a 4', '5 a 19', '20 a 59', '60 ou mais'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const nivel = (n) => (n === 0 ? 0 : n < 5 ? 1 : n < 20 ? 2 : n < 60 ? 3 : 4);
const soma = (dias) => dias.reduce((s, d) => s + d.contributionCount, 0);
const ativos = (dias) => dias.filter((d) => d.contributionCount > 0).length;

export function resumo(semanas) {
  const dias = semanas.flatMap((s) => s.contributionDays);
  // hoje ainda sem commit não quebra a ofensiva: ela conta até ontem
  const fim = dias.at(-1)?.contributionCount ? dias : dias.slice(0, -1);
  const parou = fim.findLastIndex((d) => d.contributionCount === 0);
  return {
    seguidos: fim.length - 1 - parou, semana: soma(dias.slice(-7)), mes: soma(dias.slice(-30)), ativosMes: ativos(dias.slice(-30)),
    ano: soma(dias), diasAno: ativos(dias), semanasAtivas: semanas.filter((s) => ativos(s.contributionDays)).length,
  };
}

export function painel(semanas, cobrinha) {
  const r = resumo(semanas);
  const n = (v) => v.toLocaleString('pt-BR');
  const p = (pts) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const chao = [], blocos = [], meses = [];
  let mesAnterior;
  semanas.forEach(({ contributionDays: dias }, i) => {
    const mes = Number(dias[0].date.slice(5, 7));
    if (mesAnterior && mes !== mesAnterior) meses.push(`<text x="${25 + i * 17}" y="${(196.4 + i * 5.2).toFixed(0)}" font-size="13" fill="${T.apagado}">${MESES[mes - 1]}</text>`);
    mesAnterior = mes;
    for (const { weekday, contributionCount: q } of dias) {
      const x = 130 + i * 17 - weekday * 13, y = 130 + i * 5.2 + weekday * 7.2, h = q ? 2 + Math.sqrt(q) * 8 : 0;
      const a = [x, y - h], b = [x + 14.6, y + 4.5 - h], c = [x + 3.4, y + 10.7 - h], d = [x - 11.2, y + 6.2 - h];
      const desce = ([px, py]) => [px, py + h];
      if (!q) { chao.push(`M${p([a, b, c, d])}Z`); continue; }
      const [topo, esq, dir] = CORES[nivel(q)];
      blocos.push(`<g><polygon points="${p([d, c, desce(c), desce(d)])}" fill="${esq}"/><polygon points="${p([b, c, desce(c), desce(b)])}" fill="${dir}"/><polygon points="${p([a, b, c, d])}" fill="${topo}"/></g>`);
    }
  });
  const num = (x, y, v, rotulo, cor, tam) => `<text x="${x}" y="${y}" font-size="${tam}" font-weight="700" fill="${cor}">${n(v)}</text><text x="${x}" y="${y + 22}" font-size="14" fill="${T.apagado}">${rotulo}</text>`;
  const rotulo = `Meu ano em código: ${n(r.seguidos)} dias seguidos, ${n(r.semana)} contribuições em 7 dias, ${n(r.mes)} em 30 dias e ${n(r.ano)} em 12 meses`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760" role="img" aria-label="${rotulo}">
<title>${rotulo}</title>
<!-- Gerado por scripts/painel.mjs. Não edite à mão. -->
<rect x=".5" y=".5" width="1199" height="759" rx="10" fill="${T.fundo}" stroke="${T.borda}"/>
<g font-family="${SANS}">
<path d="${chao.join('')}" fill="${CORES[0][0]}"/>
${blocos.join('')}
${meses.join('')}
<text x="440" y="44" font-size="22" font-weight="700" fill="${T.texto}">Meu ano em código</text><text x="440" y="100" font-size="34">🔥</text>
${num(492, 100, r.seguidos, 'dias seguidos', T.laranja, 44)}${num(660, 96, r.semana, 'em 7 dias', '#79B0DE', 30)}${num(800, 96, r.mes, 'em 30 dias', '#79B0DE', 30)}${num(960, 96, r.ativosMes, 'dias ativos no mês', '#79B0DE', 30)}
${num(660, 164, r.ano, 'em 12 meses', T.texto, 24)}${num(800, 164, r.diasAno, 'dias com código', T.texto, 24)}${num(960, 164, r.semanasAtivas, 'semanas ativas', T.texto, 24)}
${FAIXAS.map((f, i) => `<rect x="${40 + i * 108}" y="469" width="14" height="14" rx="3" fill="${CORES[i][0]}"/><text x="${60 + i * 108}" y="481" font-size="13" fill="${T.apagado}">${f}</text>`).join('')}
</g>
${cobrinha.replace(/<svg [^>]*>/, '<svg x="20" y="505" width="1160" height="253" viewBox="-16 -32 880 192">')}
<style>@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }</style>
</svg>
`;
}

function conferir() {
  const dia = (contributionCount) => ({ date: '2026-01-01', weekday: 0, contributionCount });
  const seguidos = (...q) => resumo([{ contributionDays: q.map(dia) }]).seguidos;
  assert.equal(seguidos(1, 0, 2, 3), 2);
  assert.equal(seguidos(1, 0, 2, 0), 1, 'hoje vazio não zera a ofensiva');
  assert.equal(seguidos(5, 5), 2);
  assert.equal(seguidos(0, 0), 0);
}

if (process.argv[1]?.endsWith('painel.mjs')) {
  conferir();
  const [usuario, entrada, saida] = process.argv.slice(2);
  const resposta = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
    body: JSON.stringify({ query: 'query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{weeks{contributionDays{date weekday contributionCount}}}}}}', variables: { u: usuario } }),
  });
  const semanas = (await resposta.json()).data?.user?.contributionsCollection.contributionCalendar.weeks;
  if (!semanas?.length) throw new Error(`calendário de contribuições não veio (HTTP ${resposta.status})`);
  fs.writeFileSync(saida, painel(semanas, fs.readFileSync(entrada, 'utf8')));
  console.log('painel gravado', JSON.stringify(resumo(semanas)));
}
