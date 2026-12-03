# automacao/

Automação que roda na **máquina do Kevin** (o GitHub Actions não enxerga o vault do Obsidian).

| Arquivo | O que faz | Como executar |
|---|---|---|
| `instalar.sh` | Liga o hook de commit em todos os repositórios (`core.hooksPath`) | `sh automacao/instalar.sh` |
| `hooks/` | Hooks `kevin-sync` e `encadear` instalados pelo `instalar.sh` | roda sozinho a cada `git commit` |
| `registrar-commit.mjs` | Anota o commit no Obsidian, recalcula o progresso e regenera o README | `node automacao/registrar-commit.mjs <pasta-do-repositorio>` |
| `commit-diario.mjs` | Commit diário do perfil, se ainda não houver um hoje | `node automacao/commit-diario.mjs` |
| `agendar-commit-diario.ps1` | Agenda o `commit-diario.mjs` no Agendador de Tarefas do Windows | `powershell -ExecutionPolicy Bypass -File automacao/agendar-commit-diario.ps1` |
| `radar.mjs` | Busca as newsletters do Radar de notícias e grava no Obsidian | `node automacao/radar.mjs` |
| `config.example.json` | Modelo de configuração (vault, caminhos, `autoPush`); `config.json` é a cópia local | copiar para `config.json` e ajustar |
| `progresso-dos-cursos.md`, `pesquisa-gemini-2026-12-02.md` | Notas de apoio da automação | só leitura |
| `sync.log` | Registro das sincronizações | gerado pelos hooks |
