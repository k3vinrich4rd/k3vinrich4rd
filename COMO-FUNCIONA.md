# Como este repositório funciona

O `README.md` é o perfil do GitHub do Kevin: **enxuto** (topo, sobre, stack, 2 projetos, experiência, trilha de estudos, formação, contato). Os blocos `AUTO:contato`, `AUTO:contatoTexto` e `AUTO:cursos` dele e o nº de testes do RKF Bank vêm de `scripts/atualizar-readme.mjs`. Todo o resto do perfil (estudos, PDI, régua, segundo cérebro, trajetória, ao vivo, diário) mora em [`docs/PERFIL-COMPLETO.md`](docs/PERFIL-COMPLETO.md), **parcialmente gerado**: os blocos entre marcadores
`<!-- AUTO:nome:START -->` e `<!-- AUTO:nome:END -->` são reescritos por scripts. O resto do texto é manual.
Antes de editar um trecho, procure se ele está dentro de um bloco `AUTO`; se estiver, altere o gerador em `scripts/`.

## Pastas

| Pasta ou arquivo | O que é | Quem mexe |
|---|---|---|
| `README.md` | O perfil enxuto (manual + 3 blocos `AUTO`) | Kevin e a Action |
| `docs/` | `PERFIL-COMPLETO.md` (o perfil longo, com os blocos `AUTO`) e o índice `docs/README.md` | Action |
| `scripts/` | Geradores do README e dos SVGs ([guia](scripts/README.md)) | Kevin |
| `assets/` | SVGs, cards, botões e currículo ([guia](assets/README.md)) | Action e Kevin |
| `automacao/` | Hooks e rotinas da máquina do Kevin ([guia](automacao/README.md)) | Kevin |
| `diario/` | Um resumo `AAAA-MM-DD.md` por dia, gerado por `scripts/perfil-diario.mjs` (fonte: `diario/inbox/`, atividade pública do GitHub ou `revisao.yml`; [inbox](diario/inbox/README.md)). Sem README próprio, porque o selo "dias registrados" conta os `.md` da pasta | rotina diária |
| `metas/` | Metas de estudo e percentuais dos cursos ([guia](metas/README.md)) | rotina de metas |
| `progresso.json` | Números do Obsidian e do RKF Bank (régua, testes, checklist) | `coletar-progresso.mjs` |
| `cursos.json` | Progresso dos cursos | tarefa agendada de cursos |
| `progresso.md` | `progresso.json` em Markdown, para espelhar no Obsidian | `perfil-diario.mjs` |
| `revisao.yml` | Tópicos de revisão em rodízio | Kevin |
| `.github/workflows/` | As Actions (tabela abaixo) | Kevin |

## Fluxo

```mermaid
flowchart TB
    A["💻 git commit<br/>em qualquer projeto"] --> B["🪝 hook<br/>automacao/registrar-commit.mjs"]
    B --> C["⚙️ coletar-progresso.mjs<br/>lê o Obsidian"]
    C --> D["📊 progresso.json"]
    D --> E["🚀 git push"]
    E --> F["🤖 Action<br/>Atualizar README"]
    F --> G["📓 README.md<br/>+ assets/"]
```

A Action também roda a cada 6 horas e pelo botão "Run workflow", mesmo sem commit novo.

## Actions

| Workflow | Para quê | Quando roda |
|---|---|---|
| `atualizar-readme.yml` | Gera blocos do README e SVGs com `node scripts/atualizar-readme.mjs --api` | a cada 6h, push em `scripts/**`, `progresso.json`, `cursos.json`, manual |
| `perfil-diario.yml` | Redesenha as metas e o `progresso.md` | quando `diario/**` ou `metas/**` mudam |
| `interacoes.yml` | Responde às issues do README (voto, visita, pergunta) | ao abrir issue |
| `snake.yml` | Gera a cobrinha do gráfico de commits | a cada 6h e a cada push |
| `manter-rkfbank-no-ar.yml` | Mantém o RKF Bank acordado | a cada 3h |
| `manter-barbearia-no-ar.yml` | Mantém a API da Barbearia acordada na janela de funcionamento | terça a sábado |

Regra de ouro: **não mover arquivos de lugar**; as Actions e os scripts dependem dos caminhos atuais.

## Conferir o % dos cursos da Udemy

O `cursos.json` guarda a trilha de estudos (campos `ordem`, `agenda` e `progresso`; `cursos[0]` precisa continuar sendo a DevSuperior, porque um badge do README lê `$.cursos[0].progresso`). O % da DevSuperior vem do Obsidian; o da Udemy se confere assim:

1. Logado na Udemy no Chrome, abra o console (F12) e cole:

```js
const r=await fetch('/api-2.0/users/me/subscribed-courses/?page_size=100&fields[course]=title,completion_ratio',{headers:{accept:'application/json'}}); copy(JSON.stringify((await r.json()).results.map(c=>({title:c.title,completion_ratio:Math.round(c.completion_ratio||0)}))))
```

2. Cole o resultado (já copiado) num arquivo, por exemplo `udemy.json`.
3. Rode `node scripts/progresso-udemy.mjs udemy.json` e depois `node scripts/atualizar-readme.mjs`.

O script casa pelo título (campo `titulo` do curso), ignora acentos e o prefixo `[NEW]`, e avisa os cursos sem correspondência.
