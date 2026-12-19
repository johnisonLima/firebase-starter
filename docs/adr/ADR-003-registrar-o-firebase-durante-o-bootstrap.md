# ADR-003 — Registrar o Firebase durante o bootstrap da aplicação

**Status:** Aceita

### Contexto

O Firebase é um serviço global utilizado por múltiplas funcionalidades da aplicação, como autenticação, Firestore, Storage e Cloud Functions.

A inicialização do SDK possui baixo custo e não realiza autenticação nem carregamento de dados automaticamente.

### Alternativas consideradas

- Inicializar no AppComponent.
- Inicializar sob demanda no primeiro Service utilizado.
- Registrar durante o bootstrap da aplicação.

### Decisão

Registrar o Firebase durante o bootstrap utilizando Providers, garantindo que o SDK esteja disponível para toda a aplicação antes da criação dos componentes.

### Consequências

**Positivas**

✔ Inicialização única do SDK.

✔ Menor acoplamento entre componentes e infraestrutura.

✔ Facilidade para reutilização por Authentication, Firestore, Storage e outros serviços.

✔ Arquitetura preparada para crescimento.

**Negativas**

✖ Pequeno aumento no tempo de inicialização da aplicação.

✖ Necessidade de tratar eventuais falhas na inicialização.

## Decisões relacionadas

- [ADR-004 — Separar configuração da inicialização do Firebase](ADR-004-separar-configuração-da-inicialização-do-firebase.md)
- [ADR-005 — Utilizar o sistema de injeção de dependências para registrar](ADR-005-utilizar-o-sistema-de-injeção-de-dependências-para-registrar.md)
- [ADR-006 — Adotar providers baseados em funções no padrão moderno](ADR-006-adotar-providers-baseados-em-funções-no-padrão-moderno.md)
- [ADR-022 — Configuração do Firebase na infraestrutura](ADR-022-configuracao-do-firebase-na-infraestrutura.md)

### Data

22/07/2026
