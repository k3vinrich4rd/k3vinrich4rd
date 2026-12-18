// Como executar: não roda sozinho; é importado por scripts/atualizar-readme.mjs (node scripts/atualizar-readme.mjs).
// Rodado por: Action "Atualizar README", via atualizar-readme.mjs.
// Banner do topo do perfil e a barra "Rumo ao Pleno", na paleta "crepúsculo tech" (ciano → violeta).
// Animações: cursor de terminal piscando (1 vez por segundo), linha de gradiente que percorre o título, barra de progresso
// que enche, ponto de status pulsando. Tudo desligado em prefers-reduced-motion (ver finalizar em tema.mjs).
import { xml } from './lib.mjs';
import { ESCURO as C, SANS, MONO, crepusculo, finalizar } from './tema.mjs';

const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

/** @param {{regua: object, rkf: {testes: number}, ck: object, trilha: string}} d  `trilha` já vem resumida ("JPA → testes → ..."). */
export function svgBanner({ regua, rkf, ck, trilha }) {
  const pctPleno = pct(regua.praticadas, regua.total);
  const tokens = ['@Transactional', '@Version', 'git push origin develop', 'HTTP 201 Created', 'SELECT * FROM tb_conta', '@DataJpaTest', 'X-Request-Id', 'mvn verify', 'docker compose up', '@RestController', 'BigDecimal saldo', 'Spring Boot 4'];
  const flutuantes = tokens.map((t, i) => {
    const x = 30 + ((i * 97) % 640);
    const y = 60 + ((i * 53) % 300);
    return `<text x="${x}" y="${y}" class="tok" style="animation-delay:-${(i * 1.7).toFixed(1)}s">${xml(t)}</text>`;
  }).join('\n    ');
  const linhas = [
    ['nível', 'Junior → Pleno', ''],
    ['ex-empresa', 'Zup Innovation · 2022–2026', ''],
    ['stack', 'Java 25 · Spring Boot 4', ''],
    ['projeto', 'RKF Bank · projeto de portfólio', ''],
    ['testes', `${rkf.testes} ✔ BUILD SUCCESS`, 'ok'],
    ['modelo', 'remoto · presencial · híbrido', ''],
    ['foco', trilha, 'cy'],
  ];
  const termo = linhas.map(([k, v, c], i) =>
    `<text x="24" y="${92 + i * 25}" class="mono ln" style="animation-delay:${(1.2 + i * 0.35).toFixed(2)}s"><tspan class="key">${xml(k)}</tspan><tspan x="114" class="${c || 'val'}">${xml(v)}</tspan></text>`).join('\n      ');
  const yBarra = 92 + linhas.length * 25;
  const atraso = (1.2 + linhas.length * 0.35).toFixed(2);
  const mvp = ck.mvp.feitos ? `${ck.mvp.feitos}/${ck.mvp.total}` : String(ck.recentes.length);
  const rotulo = `Kevin Richard, desenvolvedor Java backend. Ex-Zup Innovation (2022–2026, serviço para o Itaú). 4+ anos de experiência, aberto a propostas remotas, presenciais ou híbridas, com início imediato. Régua Pleno ${regua.praticadas} de ${regua.total}, ${rkf.testes} testes no RKF Bank, projeto de portfólio.`;
  return finalizar(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400" role="img" aria-label="${xml(rotulo)}">
  <!-- Gerado por scripts/atualizar-readme.mjs (scripts/banner.mjs) a partir de progresso.json. Não edite à mão. -->
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.fundo}"/><stop offset=".55" stop-color="#15112B"/><stop offset="1" stop-color="${C.fundo}"/></linearGradient>
    <radialGradient id="glowL" cx=".15" cy=".2" r=".6"><stop offset="0" stop-color="${C.violetaFill}" stop-opacity=".30"/><stop offset="1" stop-color="${C.violetaFill}" stop-opacity="0"/></radialGradient>
    <radialGradient id="glowR" cx=".85" cy=".85" r=".55"><stop offset="0" stop-color="${C.ciano}" stop-opacity=".22"/><stop offset="1" stop-color="${C.ciano}" stop-opacity="0"/></radialGradient>
    <linearGradient id="marca" x1="0" x2="1"><stop offset="0" stop-color="${C.ciano}"/><stop offset="1" stop-color="${C.violeta}"/></linearGradient>
    ${crepusculo('prog')}
    <linearGradient id="varre" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="linhaTitulo"><rect x="42" y="158" width="420" height="4" rx="2"/></clipPath>
    <pattern id="grade" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${C.ciano}" stroke-opacity=".07"/></pattern>
  </defs>
  <style>
    .sans { font-family: ${SANS}; }
    .mono { font-family: ${MONO}; font-size: 15px; }
    .tok { font-family: Consolas, Menlo, monospace; font-size: 13px; fill: ${C.ciano}; opacity: 0; animation: subir 14s linear infinite; }
    @keyframes subir { 0% { opacity: 0; transform: translateY(30px); } 15% { opacity: .16; } 85% { opacity: .16; } 100% { opacity: 0; transform: translateY(-60px); } }
    .entra { opacity: 0; animation: entra .8s cubic-bezier(.2,.8,.2,1) forwards; }
    @keyframes entra { from { opacity: 0; transform: translateX(-18px); } to { opacity: 1; transform: none; } }
    .ln { opacity: 0; animation: mostra .01s forwards; }
    @keyframes mostra { to { opacity: 1; } }
    .key { fill: ${C.apagado}; } .val { fill: ${C.texto}; } .ok { fill: ${C.verde}; font-weight: bold; } .cy { fill: ${C.ciano}; font-weight: bold; }
    .cursor { animation: pisca 1s step-end infinite; }
    @keyframes pisca { 50% { opacity: 0; } }
    .digita { clip-path: inset(0 100% 0 0); animation: digita 1s steps(14) .3s forwards; }
    @keyframes digita { to { clip-path: inset(0 0 0 0); } }
    .enche { transform: scaleX(0); transform-origin: left; animation: enche 1.6s cubic-bezier(.2,.8,.2,1) ${atraso}s forwards; }
    @keyframes enche { to { transform: scaleX(1); } }
    .pulso { animation: pulso 2s ease-in-out infinite; }
    @keyframes pulso { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
    .scan { animation: scan 7s linear infinite; }
    @keyframes scan { from { transform: translateY(-40px); } to { transform: translateY(440px); } }
    .percorre { animation: percorre 3.6s ease-in-out infinite; }
    @keyframes percorre { 0% { transform: translateX(-140px); } 70%, 100% { transform: translateX(460px); } }
  </style>

  <rect width="1200" height="400" fill="url(#bg)"/>
  <rect width="1200" height="400" fill="url(#grade)"/>
  <rect width="1200" height="400" fill="url(#glowL)"/>
  <rect width="1200" height="400" fill="url(#glowR)"/>
  <rect class="scan" width="1200" height="40" fill="${C.ciano}" opacity=".035"/>
  <g>
    ${flutuantes}
  </g>

  <g class="sans">
    <g class="entra" style="animation-delay:.1s">
      <rect x="40" y="58" width="312" height="28" rx="14" fill="${C.cartao}" stroke="${C.verde}" stroke-opacity=".7"/>
      <circle class="pulso" cx="58" cy="72" r="5" fill="${C.verde}"/>
      <text x="72" y="77" font-size="12.5" font-weight="700" letter-spacing=".6" fill="${C.texto}">DISPONÍVEL · INÍCIO IMEDIATO</text>
    </g>
    <text x="40" y="146" font-size="64" font-weight="800" fill="#ffffff" class="entra" style="animation-delay:.3s">Kevin Richard</text>
    <rect x="42" y="158" width="420" height="4" rx="2" fill="url(#prog)" opacity=".9"/>
    <g clip-path="url(#linhaTitulo)"><rect class="percorre" x="42" y="156" width="140" height="8" fill="url(#varre)"/></g>
    <text x="42" y="200" font-size="28" font-weight="700" fill="url(#marca)" class="entra" style="animation-delay:.5s">Java Backend Developer</text>
    <text x="42" y="230" font-size="17" fill="#c9d1d9" class="entra" style="animation-delay:.7s">Spring Boot · JPA/Hibernate · Testes · CI/CD · Cloud</text>
    <text x="42" y="254" font-size="14" fill="${C.apagado}" class="entra" style="animation-delay:.9s">ex-Zup Innovation (2022–2026, serviço para o Itaú) · Osasco, SP</text>
    <text x="42" y="274" font-size="14" fill="${C.apagado}" class="entra" style="animation-delay:1s">4+ anos de experiência · aberto a propostas: remoto, presencial ou híbrido · início imediato</text>

    <g class="entra" style="animation-delay:1.1s">
      <rect x="40" y="302" width="170" height="58" rx="10" fill="${C.cartao}" stroke="${C.borda}"/>
      <text x="56" y="328" font-size="22" font-weight="800" fill="${C.ciano}">${regua.praticadas}/${regua.total}</text>
      <text x="56" y="348" font-size="12" fill="${C.apagado}">competências de Pleno</text>
      <rect x="222" y="302" width="170" height="58" rx="10" fill="${C.cartao}" stroke="${C.borda}"/>
      <text x="238" y="328" font-size="22" font-weight="800" fill="${C.verde}">${rkf.testes}</text>
      <text x="238" y="348" font-size="12" fill="${C.apagado}">testes no RKF (portfólio)</text>
      <rect x="404" y="302" width="170" height="58" rx="10" fill="${C.cartao}" stroke="${C.borda}"/>
      <text x="420" y="328" font-size="22" font-weight="800" fill="${C.violeta}">${mvp}</text>
      <text x="420" y="348" font-size="12" fill="${C.apagado}">${ck.mvp.feitos ? 'entregas do MVP' : 'entregas recentes'}</text>
    </g>
  </g>

  <g transform="translate(680 40)">
    <rect width="480" height="320" rx="12" fill="${C.fundo}" fill-opacity=".92" stroke="${C.borda}"/>
    <rect width="480" height="34" rx="12" fill="${C.cartao}"/>
    <rect y="22" width="480" height="12" fill="${C.cartao}"/>
    <circle cx="20" cy="17" r="6" fill="#F85149"/><circle cx="40" cy="17" r="6" fill="${C.violeta}"/><circle cx="60" cy="17" r="6" fill="${C.verde}"/>
    <text x="240" y="22" text-anchor="middle" class="mono" font-size="12" fill="${C.apagado}">kevin@dev: ~ — bash</text>
    <text x="24" y="64" class="mono"><tspan fill="${C.ciano}" font-weight="bold">➜ </tspan><tspan fill="${C.violeta}">~ </tspan><tspan class="digita" fill="${C.texto}">kevin --status</tspan></text>
    <g>
      ${termo}
    </g>
    <g class="ln" style="animation-delay:${atraso}s">
      <text x="24" y="${yBarra + 4}" class="mono key">pleno</text>
      <rect x="114" y="${yBarra - 9}" width="270" height="14" rx="7" fill="${C.trilho}"/>
      <rect x="114" y="${yBarra - 9}" width="${Math.round((270 * pctPleno) / 100)}" height="14" rx="7" fill="url(#prog)" class="enche"/>
      <text x="394" y="${yBarra + 4}" class="mono cy">${pctPleno}%</text>
    </g>
    <text x="24" y="${yBarra + 36}" class="mono ln" style="animation-delay:${(Number(atraso) + 0.6).toFixed(2)}s"><tspan fill="${C.ciano}" font-weight="bold">➜ </tspan><tspan fill="${C.violeta}">~ </tspan><tspan class="cursor" fill="${C.texto}">▌</tspan></text>
  </g>
</svg>
`, { extra: '.tok { opacity: 0 !important; } .percorre { display: none; }' });
}

/** Barra "Rumo ao Pleno": quanto da régua Júnior → Pleno já tem prova em projeto. `nomes` = apelidos das competências praticadas. */
export function svgRumoAoPleno({ regua, atualizado, nomes: lista }) {
  const largura = Math.round((742 * regua.praticadas) / regua.total);
  // Em duas linhas: numa só, os nomes passavam por cima do "2 em andamento" do lado direito.
  const meio = Math.ceil(lista.length / 2);
  const nomes = [lista.slice(0, meio).join(' · '), lista.slice(meio).join(' · ')];
  const rotulo = `Rumo ao Pleno: ${regua.praticadas} de ${regua.total} competências praticadas em projeto. ${regua.andamento} em andamento e ${regua.planejadas} planejadas. Praticadas: ${lista.join(', ')}.`;
  return finalizar(`<svg xmlns="http://www.w3.org/2000/svg" width="820" height="230" viewBox="0 0 820 230" role="img" aria-label="${xml(rotulo)}">
  <!-- Gerado por scripts/atualizar-readme.mjs (scripts/banner.mjs) a partir de progresso.json. Não edite à mão. -->
  <defs>
    ${crepusculo('g')}
  </defs>
  <style>
    .t { font-family: ${SANS}; fill: ${C.texto}; }
    .dim { fill: ${C.apagado}; }
    .fill { transform: scaleX(0); transform-origin: left; animation: grow 2.4s cubic-bezier(.2,.8,.2,1) .3s forwards; }
    @keyframes grow { to { transform: scaleX(1); } }
    .rocket { animation: fly 2.4s cubic-bezier(.2,.8,.2,1) .3s forwards, bob 1.6s ease-in-out 2.7s infinite; }
    @keyframes fly { to { transform: translateX(${largura + 18}px); } }
    @keyframes bob { 0%,100% { transform: translate(${largura + 18}px, 0); } 50% { transform: translate(${largura + 18}px, -5px); } }
    .pop { opacity: 0; animation: pop .4s ease-out forwards; }
    @keyframes pop { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
    .pulse { animation: pulse 1.8s ease-in-out infinite; }
    @keyframes pulse { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
  </style>
  <rect width="820" height="230" rx="12" fill="${C.fundo}" stroke="${C.borda}"/>
  <text x="30" y="44" class="t" font-size="20" font-weight="700">🚀 Rumo ao Pleno</text>
  <text x="30" y="68" class="t dim" font-size="13">competências de Pleno já praticadas em projeto público · atualizado em ${xml(atualizado)}</text>
  <rect x="30" y="100" width="742" height="24" rx="12" fill="${C.trilho}"/>
  <rect x="30" y="100" width="${largura}" height="24" rx="12" fill="url(#g)" class="fill"/>
  <g class="rocket"><text x="10" y="120" font-size="22">🚀</text></g>
  <circle cx="772" cy="112" r="16" fill="none" stroke="${C.verde}" stroke-width="2" class="pulse"/>
  <text x="772" y="118" text-anchor="middle" font-size="16">🏁</text>
  <text x="30" y="152" class="t dim" font-size="12">Junior</text>
  <text x="772" y="152" text-anchor="end" class="t dim" font-size="12">Pleno</text>
  <g class="pop" style="animation-delay:2.6s">
    <text x="30" y="196" class="t" font-size="30" font-weight="800" fill="${C.ciano}">${regua.praticadas} / ${regua.total}</text>
    <text x="150" y="186" class="t" font-size="13">✅ praticadas</text>
    <text x="150" y="204" class="t dim" font-size="11.5">${xml(nomes[0])}</text>
    <text x="150" y="219" class="t dim" font-size="11.5">${xml(nomes[1])}</text>
  </g>
  <g class="pop" style="animation-delay:3.1s">
    <text x="790" y="196" text-anchor="end" class="t" font-size="13">🔄 ${regua.andamento} em andamento</text>
    <text x="790" y="215" text-anchor="end" class="t" font-size="13">⏳ ${regua.planejadas} planejada${regua.planejadas === 1 ? '' : 's'}</text>
  </g>
</svg>
`, { extra: `.rocket { transform: translateX(${largura + 18}px) !important; }` });
}
