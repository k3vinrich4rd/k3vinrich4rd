<div align="center">

<a href="README.md"><img src="https://img.shields.io/badge/%F0%9F%93%91%20Sum%C3%A1rio-do%20caderno-0B63B5?style=for-the-badge" alt="Sumário do caderno"/></a>

<img src="../assets/caderno/pagina-regua.svg" width="100%" alt="Página 3 de 5: Régua Júnior para Pleno"/>

<p align="center"><a href="01-como-eu-estudo.md"><b>← anterior</b></a> · <b>▰▰▰▱▱ Página 3 de 5</b> · <a href="03-quiz.md"><b>próxima →</b></a></p>

</div>

# 📈 Régua Júnior → Pleno

> Uma lista de competências de Pleno, cada uma com a prova em código. Só marco como **praticada** quando existe um projeto ou um teste que mostra isso.

<p align="center">
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fk3vinrich4rd%2Fk3vinrich4rd%2Fmain%2Fprogresso.json&query=%24.regua.praticadas&label=praticadas&color=1A7F37&style=for-the-badge" alt="Competências praticadas"/>
<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fk3vinrich4rd%2Fk3vinrich4rd%2Fmain%2Fprogresso.json&query=%24.regua.total&label=no%20total&color=0E7490&style=for-the-badge" alt="Total de competências"/>
</p>

<div align="center">
  <img src="../assets/competencias.svg" width="100%" alt="Competências de Pleno em cards: praticadas, em andamento e planejadas, cada uma com a evidência"/>
</div>

<details>
<summary><b>📋 A régua em tabela</b> · foto de 04/12/2026 (o desenho acima atualiza sozinho)</summary>
<br/>

| Competência de Pleno | Status | Evidência |
|---|:-:|---|
| API REST em camadas com DTOs e erros padronizados | ✅ | RKF Bank, DSCommerce, Workshop JPA |
| Modelagem JPA: relacionamentos, chave composta, cascata | ✅ | Workshop JPA, DSCommerce, RKF Bank |
| Testes unitários, web e de repositório | ✅ | RKF Bank (TDD na `Conta`; N+1 medido pelo `ConsultasSqlIntegracaoTest`) |
| Transações e concorrência | ✅ | RKF Bank (`Idempotency-Key`; `ConcorrenciaMySqlTest` no MySQL real; threads virtuais) |
| Integração com API externa e falhas | ✅ | RKF Bank (ViaCEP) |
| Logs e rastreabilidade | ✅ | RKF Bank |
| CI/CD, segurança e dependências | ✅ | RKF Bank |
| Git Flow, PRs e commits semânticos | ✅ | RKF Bank |
| Banco NoSQL | ✅ | Workshop MongoDB |
| Migrações versionadas | ✅ | RKF Bank (Flyway) |
| Autenticação e autorização | ✅ | RKF Bank (JWT, BCrypt, perfis, regra de dono) |
| Testes de integração com banco real | ✅ | RKF Bank (testes no MySQL 8.4 real com `@ServiceConnection`, rodando no CI) |
| Deploy em nuvem | ✅ | RKF Bank, publicado em 03/11/2026 (banco migrado para o Neon em 21/12/2026) |
| Inglês técnico | 🔄 | em andamento |
| Mensageria e microsserviços | ⏳ | Outbox do comprovante pronto na branch `refactor/monolito-modular` (em revisão); falta o broker |

</details>

## 🧪 Como eu confiro cada linha

1. **Escolho a competência** que ainda não tem prova (hoje: inglês técnico em andamento e mensageria).
2. **Estudo no segundo cérebro** ([página 2](01-como-eu-estudo.md)) e escrevo a nota com o molde de sempre.
3. **Aplico em um projeto de verdade** (RKF Bank ou Barbearia Altas Horas), com PR e teste.
4. **Só então marco** como praticada, apontando para o PR ou o teste.

> 🃏 Quer testar se a teoria por trás dessas linhas gruda? Vá para o [quiz](03-quiz.md).

---

<div align="center">

<p align="center"><a href="01-como-eu-estudo.md"><b>← anterior</b></a> · <b>▰▰▰▱▱ Página 3 de 5</b> · <a href="03-quiz.md"><b>próxima: Quiz e flashcards →</b></a></p>

</div>
