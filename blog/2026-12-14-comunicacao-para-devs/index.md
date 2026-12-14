---
slug: comunicacao-decisoes-tecnicas
title: "Como explicar decisões técnicas para quem não é técnico"
description: "Um método em 4 passos para transformar argumentos de engenharia em prazo, custo, risco e reversibilidade."
authors: [seu-autor]
tags: [carreira, comunicacao, arquitetura, adr]
date: 2026-12-14
---

Você analisou as opções, mediu os riscos e chegou à melhor solução. Na reunião, ouviu:
_"entendi, mas vamos seguir com o que já está aí"_.

A decisão estava certa. A explicação, não.

{/* truncate */}

## O problema é de tradução

Dev e gestor olham o mesmo problema por ângulos diferentes. O dev sente o atrito direto:
o deploy que trava, o módulo que ninguém quer tocar. O gestor vê prazos, orçamento e dashboards.

Isso está piorando: no [State of Developer Experience 2025 da Atlassian](https://www.atlassian.com/blog/bitbucket/developer-experience-report-2025), **63% dos devs** dizem que a liderança não entende suas dores. No ano anterior, eram 44%. O mesmo relatório aponta que devs passam só **16% do tempo programando**.

:::tip
Explicar uma decisão técnica é converter argumento de engenharia em quatro moedas de negócio:

  1. Prazo
  2. Custo
  3. Risco
  4. Reversibilidade

:::

## O que a pessoa está perguntando de verdade

| Pergunta                        | Preocupação real | O que responder                             |
| ------------------------------- | ---------------- | ------------------------------------------- |
| "Por que não do jeito simples?" | Custo            | Quanto o simples custa depois em manutenção |
| "Vai atrasar?"                  | Prazo            | Datas com e sem a decisão                   |
| "Qual o risco?"                 | Risco            | Probabilidade, impacto e plano B            |
| "E se nos arrependermos?"       | Reversibilidade  | Quanto custa voltar atrás                   |
| "Precisa ser agora?"            | Prioridade       | O que acontece se adiar                     |

Nenhuma dessas perguntas pede para explicar **como** a tecnologia funciona.

## O método em 4 passos

1. **Comece pelo problema de negócio.** "O módulo de pagamentos está acoplado ao de cadastro"
   vira "toda mudança no cadastro arrisca derrubar os pagamentos".
2. **Mostre 2 ou 3 opções reais, incluindo não fazer nada.** Essa opção quase sempre tem custo.
3. **Coloque preço em cada caminho:** prazo, esforço, risco e reversibilidade. Use faixas
   honestas ("3 a 5 semanas") em vez de uma precisão que você não tem.
4. **Recomende e diga o que se perde.** Toda decisão é um trade-off.

### Explique pela reversibilidade

Na [carta aos acionistas da Amazon de 2015](https://s2.q4cdn.com/299287126/files/doc_financials/annual/2015-Letter-to-Shareholders.PDF),
Jeff Bezos separa as decisões **irreversíveis** (portas de mão única) das **reversíveis**
(portas giratórias).

|                 | Mão única                                                      | Giratória                                      |
| --------------- | -------------------------------------------------------------- | ---------------------------------------------- |
| Exemplos        | Trocar o banco principal, adotar serviço proprietário de cloud | Trocar lib de UI, testar algo com feature flag |
| Como explicar   | "Sair depois custa meses"                                      | "Desfazemos em dias"                           |
| Nível de debate | Documentar e envolver mais gente                               | Decidir no time e medir                        |

:::info
Muitas portas de mão única **podem virar giratórias** com um piloto, um rollout gradual ou uma
camada de abstração. Propor isso reduz o medo de errar e costuma destravar a aprovação.

### Exemplo

> "Hoje, cada ajuste nas notificações leva cerca de uma semana e já causou falhas em produção
> neste trimestre. Temos três caminhos: seguir como está, um ajuste pontual (1 semana, resolve
> parte) ou reorganizar o serviço (4 semanas, e os próximos ajustes caem para 1 ou 2 dias).
> Recomendo o terceiro. O custo é adiar a próxima funcionalidade em um sprint."
:::

## Pequeno dicionário de tradução

- **Dívida técnica:** juros pagos em toda entrega nova.
- **Refatoração:** reorganizar para que as próximas mudanças fiquem mais rápidas e seguras.
- **Acoplamento alto:** mexer numa parte arrisca quebrar outra que parece não ter relação.
- **Baixa cobertura de testes:** cada deploy vira uma aposta, e quem descobre o erro é o cliente.
- **Vendor lock-in:** dependência que encarece a saída e tira poder de negociação.

## Erros que derrubam a credibilidade

- Usar uma analogia que faz o risco parecer menor do que é.
- Dar detalhe demais para se defender (soa como insegurança).
- Esconder o lado ruim da opção que você prefere.
- Dizer "depende" sem explicar do quê.
- Defender a tecnologia em vez do resultado.
- Prometer uma precisão que não existe.

## Modelo: ADR executivo

O [Architecture Decision Record](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
foi proposto por Michael Nygard em 2011. A versão executiva mantém a estrutura e troca o vocabulário:

```text
Decisão nº __: [título em linguagem de negócio]
Status: proposta | aprovada | substituída
Contexto: o que está acontecendo e por que importa agora
Opções avaliadas: 2 ou 3, com prazo, custo e risco
Decisão: o que foi escolhido e quem aprovou
Consequências: o que ganhamos, o que perdemos, quando revisamos
Tipo de porta: mão única | giratória
```

Por que isso importa mais com a IA Na Stack Overflow Developer Survey 2025, 84% dos devs usam ou pretendem usar IA, mas 46% não confiam na precisão do que ela entrega. Quando a máquina propõe três soluções em segundos, o que sobra para o humano é escolher, justificar e assumir a escolha.

Código convence máquina. **Explicação convence gente**.

Baseado no artigo Comunicação para desenvolvedores, da [Framework Digital](https://www.linkedin.com/company/https-frameworkdigital.com.br-carreiras-/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3B0mx6YEsLQZyaJEPLvI%2FMRw%3D%3D).
