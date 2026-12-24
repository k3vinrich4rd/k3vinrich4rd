# scripts/

Os scripts que geram o README do perfil e os SVGs animados. Todos usam Node 22 e rodam da **raiz do repositório**.
Nada aqui deve ser movido de lugar: as Actions e os imports dependem destes caminhos.

| Script | O que faz | Como executar | Quem roda | Lê e escreve |
|---|---|---|---|---|
| `atualizar-readme.mjs` | Reescreve os blocos `<!-- AUTO:... -->` do README e gera os SVGs (banner, números, botões, seções, terminal). Com `--api`, busca repositórios e commits na API do GitHub | `node scripts/atualizar-readme.mjs --api` (sem `--api`, pula a API) | Action **Atualizar README** (a cada 6h, a cada push em `scripts/**`, `progresso.json` ou `cursos.json`, e manual) | lê `progresso.json`, `cursos.json`, `README.md`; escreve `README.md` e `assets/` |
| `coletar-progresso.mjs` | Lê o vault do Obsidian e o repositório do RKF Bank e grava o progresso (régua, checklist, testes, estudos) | `node scripts/coletar-progresso.mjs` | À mão, ou pelo hook `automacao/registrar-commit.mjs`; só na máquina do Kevin (a Action não enxerga o vault) | lê o vault e `automacao/config.json`; escreve `progresso.json` |
| `perfil-diario.mjs` | Rotina diária: tabela de últimos commits públicos, metas, `diario/AAAA-MM-DD.md` e `progresso.md` | `node scripts/perfil-diario.mjs --so-metas` (só metas) ou `node scripts/perfil-diario.mjs` (completo); `--seco` só mostra o que mudaria | Action **Perfil diário (metas)** (modo `--so-metas`) e `rodar-diario.sh` (modo completo) | lê `metas/progresso.json`, `diario/inbox/`, `revisao.yml`, API do GitHub; escreve `README.md`, `diario/`, `progresso.md` |
| `rodar-diario.sh` | Atualiza a `main`, chama o `perfil-diario.mjs`, ajusta cabeçalhos, commita e dá push | `bash scripts/rodar-diario.sh [--seco]` | Máquina de automação (agendador local, `gh` logado); não roda em Action | escreve o que o `perfil-diario.mjs` escreve e faz o commit |
| `cursos.mjs` | Monta o bloco `AUTO:cursos` (um painel por curso, caminho dos capítulos e tabela) | não roda sozinho: é importado pelo `atualizar-readme.mjs` | Action **Atualizar README** | lê `cursos.json`; devolve Markdown ao gerador |
| `svgs.mjs` | Desenha os SVGs animados: história, números, botões, IDE, divisor e chamada final | não roda sozinho: importado pelo `atualizar-readme.mjs` | Action **Atualizar README** | recebe os dados do gerador; devolve SVG |
| `painel.mjs` | Desenha o painel "Meu ano em código": ofensiva, contribuições em 3D e a cobrinha | `GITHUB_TOKEN=... node scripts/painel.mjs <usuario> <cobrinha.svg> <saida.svg>` | Action **Gerar cobrinha** | lê o calendário na API do GitHub; escreve `painel.svg` na branch `output` |
| `visuais.mjs` | Desenha os SVGs das seções: segundo cérebro, PDI, atuação, formação e "Pergunte ao Kevin" | não roda sozinho: importado pelo `atualizar-readme.mjs` | Action **Atualizar README** | lê o texto do README; devolve SVG |
| `lib.mjs` | Funções comuns: ler/escrever arquivo, substituir bloco entre marcadores, ler o `config.json` | não roda sozinho: importado por todos | qualquer script | lê `automacao/config.json` (ou o `config.example.json`) |

Ordem de leitura sugerida: `lib.mjs` → `svgs.mjs` → `atualizar-readme.mjs`.
O mapa completo, com as pastas e as Actions, está em [`COMO-FUNCIONA.md`](../COMO-FUNCIONA.md).
