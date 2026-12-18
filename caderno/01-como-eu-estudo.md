<div align="center">

<a href="README.md"><img src="https://img.shields.io/badge/%F0%9F%93%91%20Sum%C3%A1rio-do%20caderno-8B5CF6?style=for-the-badge" alt="Sumário do caderno"/></a>

<img src="../assets/caderno/pagina-como-eu-estudo.svg" width="100%" alt="Página 2 de 5: Como eu estudo"/>

<p align="center"><a href="README.md"><b>← anterior</b></a> · <b>▰▰▱▱▱ Página 2 de 5</b> · <a href="02-regua-junior-pleno.md"><b>próxima →</b></a></p>

</div>

# 🧠 Como eu estudo

> Estudo e trabalho no mesmo caderno: um cofre de notas no **Obsidian**, organizado em áreas numeradas, que alimenta o perfil sozinho. Aqui está só o método, sem as notas pessoais.

## O método em três peças

| Peça | Para que serve | Onde ver |
|---|---|---|
| 📈 **Régua Júnior → Pleno** | Dizer com honestidade o que eu já sei fazer em projeto e o que falta. Cada competência só conta com evidência. | [Página 3](02-regua-junior-pleno.md) |
| 🃏 **Flashcards e quiz** | Treinar a resposta em voz alta antes de abrir. As perguntas saem das minhas notas e dos meus projetos. | [Página 4](03-quiz.md) |
| 🧠 **Segundo cérebro** | O cofre do Obsidian: uma nota por assunto, sempre no mesmo molde, ligada ao código real. | Logo abaixo |

## 🧭 Do estudo ao perfil

```mermaid
%%{init: {"flowchart": {"htmlLabels": false}}}%%
flowchart TB
    A["📖<br/>Estudo"] --> B["📝<br/>Nota com<br/>definição,<br/>diagrama<br/>e teste"]
    B --> C["🧭<br/>Trilhas<br/>de estudo"]
    C --> D["⚙️<br/>Script lê<br/>o cofre"]
    D --> E["📊<br/>Progresso<br/>em JSON"]
    E --> F["📓<br/>README<br/>ao vivo"]
    B -. "código real" .-> G["🏦 RKF Bank<br/>✂️ Barbearia"]
```

**As áreas do cofre** (numeradas, na ordem em que uso): Projetos · Estudos · Trilhas · Radar de notícias · Agentes de IA · Painéis. Cada coisa tem um lugar só, e o que muda todo dia (painéis) é gerado, não digitado.

<p align="center">
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fk3vinrich4rd%2Fk3vinrich4rd%2Fmain%2Fprogresso.json&query=%24.biblioteca.notas&label=notas%20de%20estudo&color=8B5CF6&style=flat-square" alt="Notas de estudo"/>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fk3vinrich4rd%2Fk3vinrich4rd%2Fmain%2Fprogresso.json&query=%24.biblioteca.comSem&label=com%20exemplo%20com%20%C3%97%20sem&color=3fb950&style=flat-square" alt="Notas com exemplo com × sem"/>
</p>

<details>
<summary><b>📝 Como cada nota de estudo é montada</b></summary>
<br/>

| Parte | O que tem | Para quê |
|---|---|---|
| 🎯 **Objetivo** | uma frase: o que eu preciso saber fazer no fim | não estudar por estudar |
| 🗂️ **Ficha** | definição curta, quando usar e quando não usar | consulta em 30 segundos |
| 📐 **Diagrama** | fluxo ou camadas em Mermaid | enxergar a ideia antes do código |
| ❌✅ **Com × sem** | o mesmo trecho sem a técnica e com ela, usando **classes reais** do RKF Bank e da Barbearia | provar a diferença no meu código |
| 🧪 **Como testar** | o teste ou o comando que mostra o efeito | se não dá para testar, ainda não aprendi |

Exemplo do padrão: na nota de **lock otimista**, o "sem" é duas transferências gravando a mesma `Conta` e uma sobrescrevendo a outra; o "com" é o `@Version` fazendo a segunda falhar, e o teste de concorrência prova isso.

</details>

<details>
<summary><b>🛠️ Como os projetos são operados</b></summary>
<br/>

- 📐 **Especificação antes do código (SDD):** cada fatia nasce de uma spec com critérios de aceite; cada critério vira um teste.
- 🍰 **Fatias pequenas:** uma entrega por vez, com PR próprio, CI verde e revisão antes de ir para a `main`.
- 🔍 **PRs revisados:** revisão por pessoa e por ferramenta (análise estática, CodeQL e revisão assistida), nunca merge no escuro.
- 📓 **Diário de bordo do projeto:** decisões em ADRs e histórico de cada fatia no repositório.
- 🤖 **Agentes de IA com papéis** (implementar, revisar, testar, documentar), sempre com **revisão humana** no fim: a IA acelera, a responsabilidade é minha.

</details>

<details open>
<summary><b>🌱 Para quem está começando: copie o método</b></summary>
<br/>

1. **Crie uma pasta por assunto**, não por data: fica fácil achar de novo.
2. **Escreva a nota com o mesmo molde** (objetivo, ficha, diagrama, com × sem, teste). Molde repetido vira hábito.
3. **Use o seu próprio projeto nos exemplos**, mesmo pequeno: código copiado de curso não gruda.
4. **Só dê o assunto como estudado quando houver um teste que passa.**
5. **Revise por trilha, uma vez por semana:** releia as fichas, refaça um teste e anote a dúvida que sobrou.

</details>

---

<div align="center">

<p align="center"><a href="README.md"><b>← anterior</b></a> · <b>▰▰▱▱▱ Página 2 de 5</b> · <a href="02-regua-junior-pleno.md"><b>próxima: Régua Júnior → Pleno →</b></a></p>

</div>
