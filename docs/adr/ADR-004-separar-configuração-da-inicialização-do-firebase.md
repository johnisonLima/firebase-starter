# ADR-004 — Separar configuração da inicialização do Firebase

**Status:** Aceita

### Contexto

A documentação oficial do Firebase mostra a configuração e a inicialização no mesmo arquivo para simplificar os exemplos. Em uma aplicação Angular, essa abordagem cria efeitos colaterais ao importar o arquivo e mistura responsabilidades.

### Alternativas consideradas

- Manter initializeApp() no arquivo de configuração.
- Inicializar no AppComponent.
- Inicializar durante o bootstrap por meio de Providers.

### Decisão

Manter `firebase.config.ts` exclusivamente para configuração (FirebaseOptions) e realizar a criação da instância do Firebase em `firebase.providers.ts`, integrando-a ao sistema de Injeção de Dependências do Angular.

### Consequências 

**Positivas**

✔ Elimina efeitos colaterais durante imports.

✔ Cada arquivo possui uma única responsabilidade.

✔ Facilita testes.

✔ Facilita a inclusão futura de Firestore, Storage e outras dependências.

**Negativas**

✖ Introduz alguns arquivos extras em relação aos exemplos da documentação.

✖ Exige conhecimento básico do sistema de DI do Angular.

## Decisões relacionadas

- [ADR-003 — Registrar o Firebase durante o bootstrap](ADR-003-registrar-o-firebase-durante-o-bootstrap.md)
- [ADR-006 — Adotar providers baseados em funções no padrão moderno](ADR-006-adotar-providers-baseados-em-funções-no-padrão-moderno.md)
- [ADR-022 — Configuração do Firebase na infraestrutura](ADR-022-configuracao-do-firebase-na-infraestrutura.md)

### Data

22/07/2026
