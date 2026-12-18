<div align="center">

<a href="README.md"><img src="https://img.shields.io/badge/%F0%9F%93%91%20Sum%C3%A1rio-do%20caderno-8B5CF6?style=for-the-badge" alt="Sumário do caderno"/></a>

<img src="../assets/caderno/pagina-quiz.svg" width="100%" alt="Página 4 de 5: Quiz e flashcards"/>

<p align="center"><a href="02-regua-junior-pleno.md"><b>← anterior</b></a> · <b>▰▰▰▰▱ Página 4 de 5</b> · <a href="04-caderno-completo.md"><b>próxima →</b></a></p>

</div>

# 🃏 Quiz e flashcards

> Como usar: leia a pergunta, **responda em voz alta** e só depois clique em *ver a resposta*. Todas as perguntas saíram de coisas que eu estudei e testei nos meus projetos. Dá para usar como treino de entrevista.

**Pular para:** [☕ Java](#-java) · [🌱 Spring](#-spring) · [🗃️ JPA](#️-jpa) · [🧪 Testes](#-testes) · [🔍 SQL](#-sql)

## ☕ Java

**1. Quanto dá `0.1 + 0.2` com `double` em Java?**

<details><summary>A) 0.3</summary>

❌ **Ainda não.** Seria o esperado, mas `double` guarda em base 2 e `0.1` não tem representação exata.

</details>
<details><summary>B) 0.30000000000000004</summary>

✅ **Isso!** É por isso que o saldo do RKF Bank é `BigDecimal` (criado a partir de `String`) e a coluna é `DECIMAL(19,2)`.

</details>
<details><summary>C) Erro de compilação</summary>

❌ **Ainda não.** Compila e roda; o problema é silencioso, o que o torna mais perigoso num banco.

</details>

**2. Para comparar dois `BigDecimal`, uso `==` ou `equals`?**

<details><summary>Ver a resposta</summary>

Nenhum dos dois: `==` compara endereço e `equals` compara a escala (`1.0` ≠ `1.00`). Para valor, use `compareTo(...) == 0`.

</details>

**3. Por que `record` é ótimo para DTO e péssimo para entidade JPA?**

<details><summary>Ver a resposta</summary>

Records são imutáveis e já trazem `equals`, `hashCode` e `toString`. O Hibernate precisa de construtor vazio e de alterar campos, o que record não permite. Cuidado: o `toString` automático pode vazar senha no log.

</details>

**4. O que é uma race condition e como o RKF Bank lida com ela?**

<details><summary>Ver a resposta</summary>

Duas threads leem o mesmo valor e gravam por cima uma da outra. Em memória resolve com `AtomicInteger`/`synchronized`; no banco, com lock otimista (`@Version`), que no RKF Bank vira `409`.

</details>

## 🌱 Spring

**5. O ViaCEP não responde. Qual a melhor resposta da API de cadastro?**

<details><summary>A) Ficar esperando até o ViaCEP voltar</summary>

❌ **Ainda não.** Uma dependência lenta não pode travar a sua API inteira.

</details>
<details><summary>B) 500 Internal Server Error</summary>

❌ **Ainda não.** O erro não é seu, é de um serviço externo. 500 esconde a causa.

</details>
<details><summary>C) Timeout curto e 503 Service Unavailable</summary>

✅ **Isso!** É o que o RKF Bank faz: timeout de 3 s e `503` com mensagem clara. CEP inexistente vira `422`.

</details>

**6. O cliente pede as contas pelo próprio id na URL (`GET /clientes/{clienteId}/contas`). O que a API responde?**

<details><summary>Ver a resposta</summary>

**`403`**, mesmo sendo o dono. Essa rota é do atendente (ADMIN); o cliente usa `GET /contas`, que descobre quem ele é pelo token. E o `403` vem **antes** do `404`: quem não é ADMIN nem descobre se aquele id existe.

</details>

**7. 200 cadastros esperando um serviço externo por 3 s. E o 201º?**

<details><summary>Ver a resposta</summary>

Com **threads virtuais** (Java 21+; o RKF Bank segue no 25), ele **não fica na fila**: enquanto espera I/O, a thread virtual libera a thread do sistema. Uma linha de configuração e um teste que garante que ela continua ligada.

</details>

**8. Por que ainda não tem broker de mensageria nem microsserviços no RKF Bank?**

<details><summary>Ver a resposta</summary>

Porque **arquitetura resolve problema que existe**. O RKF Bank é um monólito em camadas com três pessoas e um banco: broker e microsserviços não pagariam o custo de rede e de consistência eventual. O produto está completo sem broker, de propósito.

</details>

## 🗃️ JPA

**9. Duas transferências tentam debitar a mesma conta ao mesmo tempo. Com `@Version` na entidade, o que acontece com a segunda?**

<details><summary>A) Sobrescreve o saldo da primeira</summary>

❌ **Ainda não.** Isso é o que o lock otimista evita: sem ele, uma escrita apagaria a outra.

</details>
<details><summary>B) Recebe um conflito e a API devolve 409</summary>

✅ **Isso!** A versão lida já não é a atual, o Hibernate lança `OptimisticLockException` e o RKF Bank responde `409`.

</details>
<details><summary>C) Fica esperando a primeira terminar</summary>

❌ **Ainda não.** Esse é o lock **pessimista** (`SELECT ... FOR UPDATE`). O otimista não bloqueia, ele detecta o conflito.

</details>

**10. Um pedido tem vários produtos e cada item guarda quantidade e preço. Como mapear?**

<details><summary>A) `@ManyToMany` direto entre Order e Product</summary>

❌ **Ainda não.** O `@ManyToMany` puro não tem onde guardar quantidade e preço.

</details>
<details><summary>B) Entidade OrderItem com chave composta (`@EmbeddedId`)</summary>

✅ **Isso!** Exatamente o que eu fiz no DSCommerce com `OrderItemPK`: a associação vira entidade e ganha dados próprios.

</details>
<details><summary>C) Uma lista de ids de produto dentro do pedido</summary>

❌ **Ainda não.** Perde a integridade referencial e não guarda o preço da compra.

</details>

**11. Salvei uma entidade que estava num `HashSet`. Ela continua lá?**

<details><summary>Ver a resposta</summary>

**Continua**, porque o `hashCode` é fixo por classe e o `equals` compara o id do banco. Se o hash dependesse do id, ele mudaria de `null` para o UUID no `persist` e a entidade "sumiria" do conjunto.

</details>

## 🧪 Testes

**12. Por que testar repositório, se o Spring Data já gera as consultas?**

<details><summary>Ver a resposta</summary>

Porque o que quebra não é o Spring, é o **meu mapeamento**: nome de método derivado errado, cascata que não apaga o filho, constraint que não existe. Com `@DataJpaTest` eu testo o extrato, CPF duplicado, o `@Version` e que tirar uma conta da lista do cliente **não** a apaga.

</details>

**13. Por que rodar também testes num MySQL real (Testcontainers), se já tem H2?**

<details><summary>Ver a resposta</summary>

Porque o que passa no H2 tem que passar no banco de produção. Um bug real apareceu assim: o H2 2.4.240 quebrava os inserts nas tabelas com enum. Por isso o RKF Bank roda testes num MySQL 8.4 real no CI.

</details>

**14. O teste do limitador passa sozinho e falha no CI. O que investigar primeiro?**

<details><summary>Ver a resposta</summary>

**A ordem dos testes.** Teste que depende da ordem é bug: o H2 compartilhado guardava os logins errados de outro teste. Reproduzir com `-Dsurefire.runOrder` antes de corrigir.

</details>

## 🔍 SQL

**15. Como impedir dois agendamentos no mesmo horário na Barbearia Altas Horas?**

<details><summary>Ver a resposta</summary>

Não é um `if` no código: o PostgreSQL tem `EXCLUDE USING gist` com `tstzrange`, então duas reservas que se sobrepõem são recusadas pelo próprio banco, por qualquer caminho de escrita. Teste real: 12 conexões disputando o mesmo horário, só uma vence.

</details>

**16. Medi 7 consultas SQL para 5 contas e 17 para 15 contas na lista do ADMIN. O que isso mostra?**

<details><summary>Ver a resposta</summary>

Um **N+1**: o `EAGER` padrão do "para-um" disparava uma consulta extra por conta. A correção foi `LAZY` + `@EntityGraph` nas listas do ADMIN, e o `ConsultasSqlIntegracaoTest` passou a contar as consultas: depois, o número é constante. Lição: **medir antes de otimizar**.

</details>

**17. No desafio "Consulta vendas" (DevSuperior), o que o JPQL entregou?**

<details><summary>Ver a resposta</summary>

Um relatório paginado de vendas e um sumário por vendedor, os dois com JPQL. Código em [desafio-consulta-vendas](https://github.com/k3vinrich4rd/desafio-consulta-vendas).

</details>

---

<div align="center">

🙋 **Faltou uma pergunta?** [Pergunte ao Kevin](https://github.com/k3vinrich4rd/k3vinrich4rd/issues/new?template=pergunta.yml&title=%5Bpergunta%5D%20) ou veja as respostas de entrevista no [caderno completo](04-caderno-completo.md#-pergunte-ao-kevin).

<p align="center"><a href="02-regua-junior-pleno.md"><b>← anterior</b></a> · <b>▰▰▰▰▱ Página 4 de 5</b> · <a href="04-caderno-completo.md"><b>próxima: O caderno completo →</b></a></p>

</div>
