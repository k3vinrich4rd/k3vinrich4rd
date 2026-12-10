<div align="center">

<a href="https://www.linkedin.com/in/kevinrichard-java/"><img src="assets/banner.svg" width="100%" alt="Kevin Richard, desenvolvedor Java backend: Spring Boot, PostgreSQL e testes"/></a>

# Kevin Richard

**Desenvolvedor Java Backend · Júnior/Pleno · Spring Boot · PostgreSQL · testes**<br/>
Osasco/SP · disponível para início imediato

<!-- AUTO:contato:START -->
<a href="https://www.linkedin.com/in/kevinrichard-java/"><img src="https://img.shields.io/badge/LinkedIn-Kevin%20Richard-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
<a href="mailto:kevinrichardve@gmail.com?subject=Oportunidade%20-%20Java%20Backend"><img src="https://img.shields.io/badge/E--mail-falar%20comigo-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Enviar e-mail"/></a>
<a href="assets/curriculo/Kevin-Richard-Curriculo-Java-Backend.pdf"><img src="https://img.shields.io/badge/Curr%C3%ADculo-PDF-1E3A8A?style=for-the-badge&logo=adobeacrobatreader&logoColor=white" alt="Currículo em PDF"/></a>
<!-- AUTO:contato:END -->

</div>

## Sobre

Sou desenvolvedor Java backend: construo APIs REST com Spring Boot, persistência com JPA/Hibernate e PostgreSQL, e trato teste automatizado como parte da entrega. Comecei no Programa Catalisa, em 2022, e trabalhei em serviço para o Itaú por mais de 4 anos. Hoje mostro o que sei em dois projetos reais, no ar e com CI.

## Stack

<img src="https://skillicons.dev/icons?i=java,spring,postgres,mysql,mongodb,docker,aws,git,githubactions,kotlin&perline=10" alt="Java, Spring, PostgreSQL, MySQL, MongoDB, Docker, AWS, Git, GitHub Actions e Kotlin"/>

**Como uso:** Java 25 e Spring Boot (Data JPA, Security com JWT, Modulith) no dia a dia; Flyway para migrações; JUnit, Mockito e Testcontainers com banco de verdade; Docker e GitHub Actions no CI.

## Projetos em destaque

### 🏦 RKF Bank · banco digital full stack

<a href="https://rkfbank.vercel.app"><img src="assets/rkf-bank-banner.png" width="100%" alt="RKF Bank: banco digital full stack no ar"/></a>

**Problema:** conta, depósito, saque, transferência e extrato em que o dinheiro nunca fica errado e o dado pessoal nunca vaza. Construído com dois amigos de Osasco; eu cuido do backend.

- **Idempotência** com `Idempotency-Key` nas operações de dinheiro, para um retry nunca duplicar o saque.
- **Lock otimista** (`@Version`) contra saldo errado em acesso concorrente.
- **Spring Security + JWT** e migrações **Flyway** (V1 a V15 + seed).
- **360 testes automatizados no backend do RKF Bank**, com JaCoCo e CI no GitHub Actions.

[📂 Código](https://github.com/k3vinrich4rd/rkf_bank) · [🌐 Demo no ar](https://rkfbank.vercel.app) · [🧭 Decisões técnicas](https://github.com/k3vinrich4rd/rkf_bank/blob/main/planing/decisoes.md) · [⚡ Guia de visitantes](https://github.com/k3vinrich4rd/rkf_bank/blob/develop/VISITANTES.md)

### ✂️ Barbearia Altas Horas · beta no ar

<a href="https://barbearia-altas-horas.vercel.app"><img src="assets/barbearia/banner.svg" width="100%" alt="Barbearia Altas Horas: agenda online da barbearia do meu pai, em Osasco"/></a>

**Problema:** a agenda do meu pai, barbeiro desde 1997, vivia no caderno e no WhatsApp, e o cliente que marcava e não aparecia deixava a cadeira vazia. Agora o cliente escolhe o horário e paga antes.

- **PostgreSQL 18 com constraint `EXCLUDE`** barrando horário duplicado no próprio banco.
- **Spring Modulith:** módulos com fronteiras verificadas por teste.
- **Spec-Driven Development:** cada critério da especificação vira um teste.
- **673 testes automatizados no backend da Barbearia**, rodando em PostgreSQL real com Testcontainers.

[📂 Código](https://github.com/k3vinrich4rd/barbearia-altas-horas) · [🌐 Site no ar](https://barbearia-altas-horas.vercel.app) · [🧭 ADRs](https://github.com/k3vinrich4rd/barbearia-altas-horas/blob/main/docs/adr/README.md) · [📐 Especificações](https://github.com/k3vinrich4rd/barbearia-altas-horas/blob/main/docs/sdd/README.md)

<sub>⏳ Os dois sites rodam em servidor gratuito: o primeiro acesso pode levar até 1 minuto.</sub>

## Experiência

**Zup Innovation (serviço para o Itaú), jun/2022–dez/2026: Programa Catalisa e Assistant, Dev Júnior desde mai/2023 — 4+ anos**

- Backend em Java e Spring Boot: APIs REST, JPA/Hibernate, MongoDB e testes automatizados.
- Code review, trabalho em equipe e comunicação técnica em serviço para um banco.
- Entrada pelo Programa Catalisa (2022) e evolução de Assistant para Desenvolvedor Júnior.

## Trilha de estudos

<!-- AUTO:cursos:START -->
| # | Curso | Plataforma | Quando | Progresso |
|:-:|---|---|:-:|:-:|
| 1 | [Java Spring Professional](https://devsuperior.club/courses/5) | DevSuperior | Agora (foco atual) | 63% |
| 2 | Spring Boot Expert: JPA, REST, JWT, OAuth2 com Docker e AWS | Udemy | Seg/Qua | 17% |
| 3 | Java Unit Testing com Spring Boot, TDD, Junit e Mockito | Udemy | Seg/Qua | 0% |
| 4 | Formação Inteligência Artificial: Do Zero ao Avançado | Udemy | Ter/Qui | 0% |
| 5 | Ultimate AWS Certified Cloud Practitioner CLF-C02 | Udemy | Sex | 0% |
| 6 | AWS, na prática! | Udemy | Sex | 0% |
| 7 | Terraform - Do Básico ao Avançado | Udemy | Sex | 0% |

**Concluídos:** Kotlin e Spring do ZERO ao Avançado (Udemy) · Java COMPLETO Programação Orientada a Objetos + Projetos (Udemy) · Algoritmo e Lógica de Programação do Absoluto ZERO! (Udemy)

<sub>Progresso lido da plataforma do curso em 2026-12-10. Detalhe de cada curso em [docs/PERFIL-COMPLETO.md](docs/PERFIL-COMPLETO.md#-cursos-em-andamento).</sub>
<!-- AUTO:cursos:END -->

## Formação

Tecnólogo em Análise e Desenvolvimento de Sistemas (Anhanguera, 2024), com certificações em Java, Spring Boot, TDD e Mockito, SQL, cloud (AWS) e Kotlin (Alura, Udemy, AWS e Workover).

## Contato

<!-- AUTO:contatoTexto:START -->
- LinkedIn: [kevinrichard-java](https://www.linkedin.com/in/kevinrichard-java/)
- E-mail: [kevinrichardve@gmail.com](mailto:kevinrichardve@gmail.com?subject=Oportunidade%20-%20Java%20Backend)
- Currículo: [PDF](assets/curriculo/Kevin-Richard-Curriculo-Java-Backend.pdf)
<!-- AUTO:contatoTexto:END -->

<p align="center"><sub>Mais: estudos, PDI, trilhas, diário e segundo cérebro em <a href="docs/README.md">docs/</a>.</sub></p>
