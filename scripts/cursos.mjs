// Como executar: não roda sozinho; é importado por scripts/atualizar-readme.mjs (node scripts/atualizar-readme.mjs).
// Rodado por: Action "Atualizar README", via atualizar-readme.mjs.
// Bloco AUTO:cursos do README: a "Trilha de estudos" (SVG animado, assets/trilha-de-estudos.svg e a versão clara), um
// painel por curso começado (selos e tabela de capítulos recolhida) e uma tabela recolhida com a porcentagem de TODOS os cursos.
// A imagem destaca só o que já começou (barra + %) e mostra os próximos da fila; o 0% de cada um fica na tabela.
// Os dados vêm de cursos.json, mantido pela tarefa agendada "progresso-dos-cursos" do Claude (lê a plataforma no Chrome),
// então nenhum curso novo precisa de código novo: basta o campo "tema" em naFila (Arquitetura, Mensageria, Cloud e DevOps, IA, Spring).
import path from 'node:path';
import { RAIZ, escrever, xml } from './lib.mjs';
import { ESCURO, CLARO, SANS, finalizar } from './tema.mjs';

const NUMEROS = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳';

// Ordem e ícone dos temas da fila. Tema novo em cursos.json entra no fim, com 📚.
const TEMAS = [
  ['Arquitetura', '🏛️'], ['Mensageria', '📨'], ['Cloud e DevOps', '☁️'], ['IA', '🤖'], ['Spring', '🌱'],
];
// Cor de cada tema (tecnologia): Arquitetura = azul Java, Mensageria = coral, Cloud = laranja AWS, IA = dourado, Spring = verde Spring.
const CORES_TEMA = {
  escuro: { Arquitetura: '#6FA3C7', Mensageria: '#E5534B', 'Cloud e DevOps': '#FF9900', IA: '#F2CC60', Spring: '#6DB33F' },
  claro: { Arquitetura: '#2B5F8F', Mensageria: '#C0392B', 'Cloud e DevOps': '#B45309', IA: '#8A6A00', Spring: '#3B7A1E' },
};
const corTema = (t, T) => (CORES_TEMA[T.fundo === '#FFFFFF' ? 'claro' : 'escuro'][t] ?? T.ciano);
const iconeTema = (t) => TEMAS.find(([n]) => n === t)?.[1] ?? '📚';

// shields.io: hífen e sublinhado se escrevem dobrados; o resto vai codificado.
const selo = (rotulo, valor, cor) =>
  `<img src="https://img.shields.io/badge/${[rotulo, valor].map((t) => encodeURIComponent(t.replace(/-/g, '--').replace(/_/g, '__'))).join('-')}-${cor}?style=for-the-badge&labelColor=161B22" alt="${xml(`${rotulo}: ${valor}`)}"/>`;

const status = (c) => (c.feitas >= c.total ? '✅' : c.feitas > 0 ? '🔄' : '📅');
const estado = (c) => (c.feitas >= c.total ? 'concluído' : c.feitas > 0 ? 'em andamento' : 'a começar');

// Quebra o texto em até `max` linhas de no máximo `largura` caracteres (o SVG não quebra linha sozinho).
function quebrar(texto, largura, max) {
  const linhas = [''];
  for (const palavra of String(texto).split(' ')) {
    const atual = linhas[linhas.length - 1];
    if ((atual + ' ' + palavra).trim().length <= largura) linhas[linhas.length - 1] = (atual + ' ' + palavra).trim();
    else if (linhas.length < max) linhas.push(palavra);
    else { linhas[linhas.length - 1] = `${atual.slice(0, largura - 1)}…`; break; }
  }
  return linhas;
}

const POR_CARTAO = 4; // próximos cursos visíveis em cada cartão; o resto vira "+ N na fila"
const naOrdem = (fila) => [...(fila ?? [])].sort((a, b) => (a.prioridade ?? 999) - (b.prioridade ?? 999));
const comecados = (dados) => (dados?.cursos ?? []).filter((c) => c.progresso > 0);

/** Cursos da fila agrupados por tema, na ordem de TEMAS. Os já começados ficam nas barras do topo. */
function porTema(dados) {
  const grupos = new Map(TEMAS.map(([n]) => [n, []]));
  const add = (tema, item) => {
    const t = tema || 'Outros';
    if (!grupos.has(t)) grupos.set(t, []);
    grupos.get(t).push(item);
  };
  for (const c of naOrdem(dados?.naFila)) add(c.tema, { nome: c.nome, estado: 'fila', plataforma: c.plataforma, url: c.url, aulas: c.aulas });
  return [...grupos].filter(([, itens]) => itens.length);
}

// ---------- 🗺️ trilha de estudos (SVG animado) ----------

/**
 * Mapa em serpentina: a primeira linha é o curso atual, capítulo a capítulo (o caminho se desenha até onde parei);
 * a segunda linha são as próximas paradas, uma estação por tema. `T` = ESCURO ou CLARO (tema.mjs).
 */
export function svgTrilha(dados, T = ESCURO) {
  const W = 1200;
  const curso = (dados?.cursos ?? []).find((c) => (c.capitulos ?? []).length && c.progresso > 0) ?? (dados?.cursos ?? []).find((c) => (c.capitulos ?? []).length);
  const caps = curso?.capitulos ?? [];
  const temas = porTema(dados);
  const concluidos = dados?.concluidos ?? [];

  // --- linha 1: capítulos do curso atual ---
  const barras = comecados(dados);
  const Y1 = 118 + barras.length * 30 + 14;
  const margem = 110;
  const xs = caps.map((_, i) => (caps.length === 1 ? W / 2 : margem + (i * (W - 2 * margem)) / (caps.length - 1)));
  const atual = Math.max(0, caps.findIndex((c) => c.feitas < c.total)); // primeiro capítulo ainda não concluído
  const emAndamento = caps[atual] && caps[atual].feitas < caps[atual].total;
  const xAtual = xs[atual] ?? margem;
  const estacoes = caps.map((c, i) => {
    const x = xs[i];
    const feito = c.feitas >= c.total;
    const agora = i === atual && emAndamento;
    const cor = feito ? T.verde : agora ? T.laranja : T.apagado;
    const nome = quebrar(c.nome, 24, 3);
    const miolo = feito
      ? `<path d="M-6 0.5 L-2 5 L7 -5" fill="none" stroke="${T.fundo}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<text y="5" text-anchor="middle" style="font: 700 14px ${SANS}" fill="${agora ? T.fundo : T.texto}">${i + 1}</text>`;
    return `  <g class="pop" style="animation-delay:${(0.3 + i * 0.25).toFixed(2)}s">
    ${agora ? `<circle class="onda" cx="${x}" cy="${Y1}" r="16" fill="none" stroke="${T.laranja}" stroke-width="2"/>` : ''}
    <circle cx="${x}" cy="${Y1}" r="16" fill="${feito || agora ? cor : T.cartao}" stroke="${cor}" stroke-width="2.5"${!feito && !agora ? ' stroke-dasharray="4 3"' : ''}/>
    <g transform="translate(${x} ${Y1})">${miolo}</g>
    ${nome.map((l, k) => `<text x="${x}" y="${Y1 + 42 + k * 15}" text-anchor="middle" style="font: 600 12.5px ${SANS}" fill="${T.texto}">${xml(l)}</text>`).join('\n    ')}
    <text x="${x}" y="${Y1 + 42 + nome.length * 15 + 4}" text-anchor="middle" style="font: 500 12px ${SANS}" fill="${agora ? T.laranja : T.apagado}">${status(c)} ${c.feitas}/${c.total} aulas${agora ? ' · agora' : ''}</text>
  </g>`;
  }).join('\n');
  const alturaLabels = 42 + 3 * 15 + 24; // espaço máximo dos rótulos dos capítulos

  // --- linha 2: próximas paradas por tema ---
  const Ymid = Y1 + alturaLabels + 18;
  const Y2 = Ymid + 52;
  const k = Math.max(temas.length, 1);
  const GAP = 12;
  const largCard = (W - 32 - (k - 1) * GAP) / k;
  const xt = temas.map((_, i) => 16 + i * (largCard + GAP) + largCard / 2);
  const linhasDoTema = (itens) => itens.map((it) => ({ it, linhas: quebrar(it.nome, Math.max(18, Math.floor(largCard / 7.1)), 2) }));
  const visiveis = (itens) => itens.slice(0, POR_CARTAO);
  const alturas = temas.map(([, itens]) => 50 + linhasDoTema(visiveis(itens)).reduce((s, { linhas }) => s + linhas.length * 14 + 6, 0) + (itens.length > POR_CARTAO ? 20 : 0) + 8);
  const altCard = Math.max(...alturas, 90);
  const cards = temas.map(([tema, itens], i) => {
    const x = 16 + i * (largCard + GAP);
    let y = Y2 + 40;
    const corpo = linhasDoTema(visiveis(itens)).map(({ it, linhas }) => {
      const glifo = it.estado === 'andamento' ? '🔄' : it.estado === 'pausado' ? '⏸️' : '▫️';
      const sufixo = it.pct ? ` · ${it.pct}%` : '';
      const txt = linhas.map((l, j) => `<text x="${x + (j ? 32 : 14)}" y="${y + 46 + j * 14}" style="font: 400 11.5px ${SANS}" fill="${T.texto}">${j ? '' : `${glifo} `}${xml(l)}${j === linhas.length - 1 ? xml(sufixo) : ''}</text>`).join('\n      ');
      y += linhas.length * 14 + 6;
      return txt;
    }).join('\n      ') + (itens.length > POR_CARTAO ? `\n      <text x="${x + 14}" y="${y + 48}" style="font: 600 11.5px ${SANS}" fill="${corTema(tema, T)}">+ ${itens.length - POR_CARTAO} na fila</text>` : '');
    return `  <g class="sobe" style="animation-delay:${(2.2 + i * 0.2).toFixed(2)}s">
    <rect x="${x}" y="${Y2 + 40}" width="${largCard}" height="${altCard}" rx="12" fill="${T.cartao}" stroke="${corTema(tema, T)}" stroke-opacity=".7"/>
    <rect x="${x}" y="${Y2 + 52}" width="4" height="${altCard - 24}" rx="2" fill="${corTema(tema, T)}"/>
    <text x="${x + 14}" y="${Y2 + 66}" style="font: 800 14px ${SANS}" fill="${T.texto}">${xml(tema)}</text>
    <text x="${x + largCard - 14}" y="${Y2 + 66}" text-anchor="end" style="font: 700 12px ${SANS}" fill="${corTema(tema, T)}">${itens.length} ${itens.length === 1 ? 'curso' : 'cursos'}</text>
      ${corpo}
  </g>`;
  }).join('\n');
  const estacoesTema = temas.map(([tema], i) => `  <g class="pop" style="animation-delay:${(2 + i * 0.2).toFixed(2)}s">
    <circle cx="${xt[i]}" cy="${Y2}" r="17" fill="${T.fundo === '#FFFFFF' ? '#161B22' : T.cartao}" stroke="${corTema(tema, T)}" stroke-width="2.5"/>
    <text x="${xt[i]}" y="${Y2 + 6}" text-anchor="middle" style="font: 17px ${SANS}">${iconeTema(tema)}</text>
  </g>`).join('\n');

  const yFim = Y2 + 40 + altCard + 14;
  const H = concluidos.length ? yFim + 40 : yFim + 6;
  const faixaConcluidos = concluidos.length
    ? `  <g class="sobe" style="animation-delay:3.4s">
    <rect x="16" y="${yFim}" width="${W - 32}" height="30" rx="15" fill="${T.cartao}" stroke="${T.verde}" stroke-opacity=".6"/>
    <text x="34" y="${yFim + 20}" style="font: 700 12.5px ${SANS}" fill="${T.verde}">✅ Concluídos</text>
    <text x="140" y="${yFim + 20}" style="font: 400 12.5px ${SANS}" fill="${T.texto}">${xml(concluidos.map((c) => c.nome).join(' · '))}</text>
  </g>`
    : '';

  // --- barras de avanço dos cursos começados ---
  const BX = 420;
  const BL = W - BX - 90;
  const faixaBarras = barras.map((c, i) => {
    const y = 68 + i * 30;
    const parado = c.situacao === 'pausado';
    return `  <g class="sobe" style="animation-delay:${(0.1 + i * 0.15).toFixed(2)}s">
    <text x="24" y="${y + 5}" style="font: 600 13.5px ${SANS}" fill="${T.texto}">${parado ? '⏸️' : '🔄'} ${xml(quebrar(c.nome, 36, 1)[0])}${parado ? ' · pausado' : ''}</text>
    <rect x="${BX}" y="${y - 6}" width="${BL}" height="12" rx="6" fill="${T.borda}"/>
    <rect x="${BX}" y="${y - 6}" width="${Math.max(12, (BL * c.progresso) / 100).toFixed(1)}" height="12" rx="6" fill="${parado ? T.apagado : T.laranja}"/>
    <text x="${W - 24}" y="${y + 5}" text-anchor="end" style="font: 800 14px ${SANS}" fill="${T.texto}">${c.progresso}%</text>
  </g>`;
  }).join('\n');

  // --- caminhos ---
  const x0 = xs[0] ?? margem;
  const xUlt = xs.at(-1) ?? W - margem;
  const xt0 = xt[0] ?? 128;
  const conector = `M ${xUlt} ${Y1} H ${W - 34} Q ${W - 14} ${Y1} ${W - 14} ${Y1 + 20} V ${Ymid - 20} Q ${W - 14} ${Ymid} ${W - 34} ${Ymid} H ${xt0 + 20} Q ${xt0} ${Ymid} ${xt0} ${Ymid + 20} V ${Y2}`;
  const linhaTemas = temas.length > 1 ? `M ${xt0} ${Y2} H ${xt.at(-1)}` : '';
  const caminhos = `${caps.length ? `<path d="M ${x0} ${Y1} H ${xUlt}" fill="none" stroke="${T.borda}" stroke-width="6" stroke-linecap="round"/>
  <path class="desenha" d="M ${x0} ${Y1} H ${Math.max(xAtual, x0 + 1)}" pathLength="100" fill="none" stroke="url(#cre)" stroke-width="6" stroke-linecap="round"/>
  <path d="${conector}" fill="none" stroke="${T.borda}" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round" class="aparece"/>` : ''}
  ${linhaTemas ? `<path d="${linhaTemas}" fill="none" stroke="${T.borda}" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round" class="aparece"/>` : ''}`;

  // --- texto de acessibilidade (o mesmo conteúdo, em palavras) ---
  const resumoCaps = caps.length
    ? `${curso.nome} (${curso.plataforma}), ${curso.progresso}%: ${caps.map((c, i) => `capítulo ${i + 1}, ${c.nome}, ${estado(c)} (${c.feitas} de ${c.total} aulas)`).join('; ')}.`
    : 'Nenhum curso com capítulos em andamento.';
  const resumoTemas = temas.map(([t, itens]) => `${t}: ${itens.map((i) => i.nome + (i.pct ? ` (${i.pct}%)` : '')).join(', ')}`).join('. ');
  const resumoOk = concluidos.length ? ` Concluídos: ${concluidos.map((c) => c.nome).join(', ')}.` : '';
  const rotulo = `Trilha de estudos. ${barras.map((c) => `${c.nome}: ${c.progresso}%${c.situacao === 'pausado' ? ', pausado' : ''}`).join('; ')}. ${resumoCaps} Próximas paradas por tema. ${resumoTemas}.${resumoOk}`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${xml(rotulo)}">
  <!-- Gerado por scripts/cursos.mjs a partir de cursos.json. Não edite à mão. -->
  <defs>
    <linearGradient id="cre" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="0"><stop offset="0" stop-color="${T.laranja}"/><stop offset="1" stop-color="${T.azul}"/></linearGradient>
  </defs>
  <style>
    .desenha { stroke-dasharray: 100; stroke-dashoffset: 100; animation: desenha 2.6s cubic-bezier(.4,0,.2,1) .3s forwards; }
    @keyframes desenha { to { stroke-dashoffset: 0; } }
    .aparece { opacity: 0; animation: aparece 1s ease-out 2s forwards; }
    @keyframes aparece { to { opacity: 1; } }
    .pop { opacity: 0; animation: pop .5s cubic-bezier(.2,.8,.2,1) forwards; }
    @keyframes pop { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .sobe { opacity: 0; animation: pop .6s cubic-bezier(.2,.8,.2,1) forwards; }
    .onda { transform-box: fill-box; transform-origin: center; animation: onda 2.2s ease-out infinite; }
    @keyframes onda { 0% { transform: scale(1); opacity: .9; } 100% { transform: scale(1.9); opacity: 0; } }
  </style>
  <rect width="${W}" height="${H}" rx="16" fill="${T.fundo}" stroke="${T.borda}"/>
  <text x="24" y="34" style="font: 800 18px ${SANS}" fill="${T.texto}">🗺️ Trilha de estudos</text>
  <text x="${W - 24}" y="34" text-anchor="end" style="font: 400 12.5px ${SANS}" fill="${T.apagado}">${barras.length} em andamento · ${(dados?.naFila ?? []).length} na fila · ${concluidos.length} concluídos</text>
${faixaBarras}
  ${caminhos}
${estacoes}
  <text x="${xt0 + 28}" y="${Ymid - 8}" style="font: 700 11.5px ${SANS}; letter-spacing: 1.2px" fill="${T.laranja}">PRÓXIMAS PARADAS, POR TEMA</text>
${estacoesTema}
${cards}
${faixaConcluidos}
</svg>
`;
  return finalizar(svg);
}

// ---------- painel do curso e fila ----------

function painel(curso) {
  const caps = curso.capitulos ?? [];
  const concluidos = caps.filter((c) => c.feitas >= c.total).length;
  const selos = [
    selo('progresso', `${curso.progresso}%`, 'B45309'),
    caps.length && selo('capítulos concluídos', `${concluidos} de ${caps.length}`, '2B5F8F'),
    curso.desafios?.total && selo('desafios entregues', `${curso.desafios.feitos} de ${curso.desafios.total}`, '3A75B0'),
  ].filter(Boolean);
  const tabela = caps.map((c, i) => `| ${i + 1} | ${c.nome} | ${c.feitas}/${c.total} | ${c.duracao ?? ''} | ${status(c)} ${estado(c)} | ${c.entrega ?? ''} |`);
  const textoCaps = caps.length
    ? `<sub>${caps.map((c, i) => `${NUMEROS[i] ?? i + 1} ${c.nome} ${status(c)} ${c.feitas}/${c.total}`).join(' · ')}</sub>\n`
    : '';
  return `#### ${curso.progresso >= 100 ? '✅' : '☕'} [${curso.nome}](${curso.url}) · ${curso.plataforma}

<div align="center">

${selos.join('\n')}

</div>
${caps.length ? `
${textoCaps}
<details>
<summary><b>Ver capítulos em tabela</b> · acessível para leitor de tela</summary>
<br/>

| # | Capítulo | Aulas | Duração | Status | O que entreguei |
|:-:|---|:-:|:-:|:-:|---|
${tabela.join('\n')}

</details>
` : ''}${curso.aulas ? `
<sub>${curso.aulas.feitas} de ${curso.aulas.total} aulas assistidas</sub>` : ''}`;
}

export function blocoCursos(dados) {
  // A trilha animada e a versão clara: o README escolhe pelo tema do visitante (<picture>).
  escrever(path.join(RAIZ, 'assets', 'trilha-de-estudos.svg'), svgTrilha(dados, ESCURO));
  escrever(path.join(RAIZ, 'assets', 'trilha-de-estudos-claro.svg'), svgTrilha(dados, CLARO));
  const cursos = (dados?.cursos ?? []).filter((c) => c.progresso > 0);
  const comCapitulos = cursos.filter((c) => (c.capitulos ?? []).length);
  const atual = comCapitulos[0];
  const temas = porTema(dados);
  const altTrilha = `Trilha de estudos animada. ${atual ? `Curso atual: ${atual.nome}, ${atual.progresso}%, ${atual.capitulos.filter((c) => c.feitas >= c.total).length} de ${atual.capitulos.length} capítulos concluídos. ` : ''}Próximas paradas por tema: ${temas.map(([t, itens]) => `${t} (${itens.length})`).join(', ')}. O mesmo conteúdo está em texto logo abaixo.`;
  const imagem = `<div align="center">
<picture>
  <source media="(prefers-color-scheme: light)" srcset="assets/trilha-de-estudos-claro.svg"/>
  <img src="assets/trilha-de-estudos.svg" width="100%" alt="${xml(altTrilha)}"/>
</picture>
</div>`;
  const partes = [imagem, ...(comCapitulos.length ? comCapitulos.map(painel) : ['<sub>Nenhum curso com capítulos em andamento agora.</sub>'])];
  // Tabela recolhida com a porcentagem de todos os cursos: começados, fila (na ordem de estudo) e concluídos.
  const linha = (c, situacao) => `| ${c.url ? `[${c.nome}](${c.url})` : c.nome} | ${c.plataforma ?? ''} | ${c.aulas?.total ?? c.aulas ?? ''} | ${c.progresso ?? 0}% | ${situacao} |`;
  const fila = naOrdem(dados?.naFila);
  const ok = dados?.concluidos ?? [];
  partes.push(`<details>
<summary><b>📊 Todos os cursos, com a porcentagem de cada um</b> · ${cursos.length} em andamento, ${fila.length} na fila, ${ok.length} concluídos</summary>
<br/>

| Curso | Plataforma | Aulas | Progresso | Situação |
|---|---|:-:|:-:|---|
${[...cursos.map((c) => linha(c, c.situacao === 'pausado' ? '⏸️ pausado' : '🔄 em andamento')), ...fila.map((c) => linha(c, `${iconeTema(c.tema)} na fila · ${c.tema ?? 'Outros'}`)), ...ok.map((c) => linha(c, '✅ concluído'))].join('\n')}

</details>`);
  partes.push(`<sub>🤖 Progresso lido da plataforma do curso pela minha automação em ${String(dados?.atualizado ?? '—').split('-').reverse().join('/')}.</sub>`);
  return partes.join('\n\n');
}
