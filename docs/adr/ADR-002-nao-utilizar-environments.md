# ADR-002 — Não utilizar environments

**Status:** Aceita

### Contexto

O Angular 21 não cria mais environments por padrão.

O projeto possui apenas um ambiente Firebase e, no momento, não há uma necessidade concreta que justifique manter configurações específicas por ambiente.

### Decisão

Não criar environments enquanto não surgir uma necessidade concreta de configurações específicas por ambiente. Para a configuração atual do Firebase, utilizar o arquivo dedicado `core/config/firebase.config.ts`.

### Consequências

✔ Menos complexidade

✔ Responsabilidade bem definida

✔ Permite introduzir environments quando surgir uma necessidade concreta, sem mantê-los antes disso.

### Data

22/07/2026
