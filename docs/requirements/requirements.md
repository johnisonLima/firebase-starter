# Requisitos — Firebase Starter

## 1. Introdução

Este documento cataloga os requisitos funcionais e não funcionais identificados no Firebase Starter a partir da implementação atual, dos testes, das Sprints concluídas, do planejamento das Sprints 7 a 11, do backlog, das FIXs concluídas, das ADRs e da documentação arquitetural.

O catálogo tem como finalidade servir de base para a compreensão do escopo do projeto, para a identificação do que já foi implementado e do que permanece planejado, e para a futura elaboração da matriz de rastreabilidade.

Este documento não substitui a documentação arquitetural, as ADRs, o histórico de Sprints ou o backlog. As decisões arquiteturais são referenciadas como contexto, não convertidas em requisitos funcionais.

## 2. Objetivo e escopo

### 2.1 Objetivo

Registrar, de forma objetiva e verificável, os comportamentos e atributos de qualidade que compõem o Firebase Starter, distinguindo implementação de planejamento e de validação.

### 2.2 Escopo

Fazem parte deste catálogo:

- funcionalidades de autenticação, conta e proteção de rotas;
- persistência e operações de dados no Cloud Firestore;
- componentes e recursos compartilhados da interface;
- integração HTTP e controle de carregamento;
- atributos de arquitetura, segurança, acessibilidade, responsividade, usabilidade, testabilidade, desempenho e compatibilidade;
- requisitos previstos nas Sprints 7 a 11 e no backlog, identificados como planejados.

Não fazem parte deste documento:

- a matriz de rastreabilidade, que será criada em etapa posterior;
- regras de negócio específicas de domínio que não existam no código;
- configurações realizadas diretamente no console do Firebase;
- decisões arquiteturais tratadas como requisitos funcionais;
- itens de roadmap sem evidência no repositório.

### 2.3 Fontes e método de análise

A análise priorizou o código-fonte e as configurações como evidência do comportamento existente. Quando a documentação divergiu da implementação, a divergência foi registrada na seção 7 sem alteração dos arquivos originais.

Fontes consultadas:

- `src/app/core`, `src/app/features`, `src/app/shared`, `src/styles.scss` e configurações do projeto;
- `tests/` e arquivos `*.spec.ts`;
- `.github/workflows/ci.yml`;
- `docs/sprints/sprints.md`, `docs/sprints/sprint-planning.md` e `docs/sprints/backlog.md`;
- `docs/Architecture-v1.0.md`, `docs/project-status.md`, `docs/adr/` e `docs/requirements/remediation-backlog.md`;
- `docs/data/user-profile.md` e `docs/security/firestore-authorization.md`;
- `docs/ui/design-system/`.

Critérios adotados:

- **Implementado** exige comportamento presente no código, independentemente de existir teste automatizado.
- **Parcialmente implementado** exige implementação incompleta, inacessível ao usuário ou restrita a parte do fluxo previsto.
- **Planejado** exige registro em Sprint futura ou backlog, sem implementação correspondente no código.
- **A validar** é usado quando não há evidência suficiente para confirmar ou negar o comportamento.
- A existência de um teste não foi tratada como prova de validação do requisito.

## 3. Convenções e identificação dos requisitos

### 3.1 Identificação

- Requisitos funcionais usam `RF-001`, `RF-002`, `RF-003` e assim por diante.
- Requisitos não funcionais usam `RNF-001`, `RNF-002`, `RNF-003` e assim por diante.
- Os identificadores são estáveis e não devem ser reutilizados para outro requisito.
- Requisitos planejados mantêm a mesma sequência de identificação e são apresentados na seção 6.

### 3.2 Categorias

As categorias indicam a natureza predominante do requisito: Autenticação, Navegação, Segurança, Dados, Interface, Validação, Integração, Desenvolvimento, Arquitetura, Manutenibilidade, Acessibilidade, Responsividade, Compatibilidade, Usabilidade, Testabilidade, Qualidade e Desempenho.

### 3.3 Referências

A coluna **Referência** indica a origem ou o planejamento identificável:

- `Sprint 1` a `Sprint 6`: histórico em `docs/sprints/sprints.md`;
- `Sprint 7` a `Sprint 11`: planejamento em `docs/sprints/sprint-planning.md`;
- `Backlog`: itens sem Sprint definida em `docs/sprints/backlog.md`;
- `ADR-xxx`: decisão arquitetural relacionada;
- `FIX-xxx`: correção e evidência de encerramento em `docs/requirements/remediation-backlog.md` e nos checklists de FIX;
- `Architecture`: `docs/Architecture-v1.0.md`;
- `Design System`: `docs/ui/design-system/`;
- `—`: sem referência documental específica identificável.

### 3.4 Resumo quantitativo

| Status | Requisitos funcionais | Requisitos não funcionais | Total |
|---|---:|---:|---:|
| Implementado | 57 | 39 | 96 |
| Parcialmente implementado | 0 | 1 | 1 |
| Planejado | 16 | 2 | 18 |
| A validar | 0 | 1 | 1 |
| **Total** | **73** | **43** | **116** |

## 4. Requisitos funcionais

Os requisitos desta seção possuem implementação total ou parcial no código atual. Requisitos planejados estão na seção 6.

### 4.1 Autenticação e conta

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RF-001 | Cadastro de conta com e-mail e senha | Permite criar uma conta informando e-mail, senha e confirmação de senha, com validação dos campos antes do envio. | Autenticação | Implementado | Sprint 2 |
| RF-002 | Login com e-mail e senha | Permite autenticar-se com credenciais válidas; após o login, usuários com e-mail verificado podem acessar o dashboard, enquanto usuários não verificados são encaminhados à tela de verificação. | Autenticação | Implementado | Sprint 2 e 4 |
| RF-003 | Logout | Permite encerrar a sessão autenticada e retorna o usuário à tela de login. | Autenticação | Implementado | Sprint 4 |
| RF-004 | Solicitação de recuperação de senha | Permite informar um e-mail e solicitar o envio das instruções de redefinição de senha. | Autenticação | Implementado | Sprint 2 |
| RF-005 | Confirmação da solicitação de recuperação | Exibe confirmação quando a solicitação de redefinição de senha é concluída sem erro na aplicação. | Autenticação | Implementado | Sprint 2 |
| RF-006 | Envio de verificação após cadastro | Após o cadastro, envia o e-mail de verificação e direciona o usuário para a tela de verificação. | Autenticação | Implementado | Sprint 2 |
| RF-007 | Reenvio de e-mail de verificação | Permite solicitar novo envio do e-mail de verificação na tela correspondente. | Autenticação | Implementado | Sprint 2 |
| RF-008 | Reverificação manual do e-mail | Permite recarregar o usuário autenticado e liberar o dashboard quando o e-mail for confirmado. | Autenticação | Implementado | Sprint 2 |
| RF-009 | Persistência da sessão | Mantém a sessão autenticada após recarregar a aplicação, usando persistência local do Firebase Auth. | Autenticação | Implementado | Sprint 4 |
| RF-010 | Estado de autenticação reativo | Expõe usuário, estado de autenticação, carregamento, erro e e-mail verificado por Signals. | Autenticação | Implementado | Sprint 4 |
| RF-011 | Identificação do e-mail em verificação | Exibe na tela de verificação o e-mail da conta autenticada. | Autenticação | Implementado | Sprint 2 |
| RF-012 | Validação do formulário de login | Exige e-mail válido e senha com pelo menos seis caracteres antes de permitir o envio. | Autenticação | Implementado | Sprint 2 |
| RF-013 | Confirmação de senha no cadastro | Exige que a confirmação seja igual à senha informada. | Autenticação | Implementado | Sprint 2 |
| RF-014 | Mensagens de erro de autenticação | Converte códigos do Firebase Auth em mensagens em português e as exibe no formulário. | Autenticação | Implementado | Sprint 2 |
| RF-015 | Limpeza de erro ao editar formulário | Remove a mensagem de erro de autenticação quando o usuário altera os dados do formulário de login. | Autenticação | Implementado | Sprint 2 e FIX-001 |
| RF-016 | Alternância de visibilidade da senha | Permite mostrar e ocultar o conteúdo dos campos de senha. | Autenticação | Implementado | Sprint 2 |
| RF-017 | Autofoco no primeiro campo | Posiciona o foco no primeiro campo do formulário ao abrir a tela. | Usabilidade | Implementado | Sprint 2 |
| RF-018 | Carregamento nos formulários de autenticação | Nos formulários de login, cadastro e recuperação de senha, exibe o estado de carregamento da operação e desabilita o envio enquanto ela está em andamento. O reenvio e a reverificação do e-mail não estão cobertos por este requisito. | Autenticação | Implementado | Sprint 4 |
| RF-019 | Bloqueio de envio inválido | Impede o envio e marca os campos como tocados quando o formulário está inválido. | Autenticação | Implementado | Sprint 2 |
| RF-020 | Navegação entre telas de autenticação | Oferece links entre login, cadastro, recuperação de senha e retorno ao login. | Navegação | Implementado | Sprint 2 |

**Observação sobre RF-015:** o cadastro e a recuperação de senha limpam o erro ao alterar o formulário; o login não executa essa limpeza.

### 4.2 Navegação e proteção de rotas

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RF-021 | Redirecionamento da raiz | A rota raiz redireciona o usuário para `/login`. | Navegação | Implementado | Sprint 2 |
| RF-022 | Proteção de rotas autenticadas | Impede o acesso a rotas protegidas sem sessão ativa, redirecionando ao login. | Segurança | Implementado | Sprint 4 |
| RF-023 | Redirecionamento de visitante autenticado | Impede que usuário autenticado acesse login, cadastro e recuperação de senha, redirecionando ao dashboard. | Navegação | Implementado | Sprint 4 |
| RF-024 | Restrição por e-mail verificado | Exige e-mail verificado para acessar o dashboard. | Segurança | Implementado | Sprint 4 |
| RF-025 | Redirecionamento para verificação | Encaminha usuário autenticado com e-mail não verificado para `/verify-email`. | Navegação | Implementado | Sprint 4 |
| RF-026 | Redirecionamento pós-login e pós-verificação | Após login, encaminha usuários com e-mail verificado ao dashboard e usuários não verificados à tela de verificação. Após a reverificação confirmar o e-mail, encaminha o usuário ao dashboard. | Navegação | Implementado | Sprint 2 e 4 |
| RF-055 | Login com Google | Permite autenticar-se com uma conta Google integrada ao Firebase Authentication por popup. | Autenticação | Implementado | Sprint 6 |
| RF-056 | Integração do login Google ao fluxo existente | Integra o login Google ao estado de autenticação, guards, navegação e sincronização do perfil já existentes. | Autenticação | Implementado | Sprint 6 |

### 4.3 Persistência e dados

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RF-027 | Criação de registro | Cria um documento em uma coleção do Firestore e retorna o identificador gerado. | Dados | Implementado | Sprint 3 |
| RF-028 | Consulta por identificador | Retorna o registro correspondente ao identificador ou `null` quando ele não existe. | Dados | Implementado | Sprint 3 |
| RF-029 | Listagem de registros | Retorna todos os documentos da coleção como entidades contendo `id`. | Dados | Implementado | Sprint 3 |
| RF-030 | Atualização de registro | Atualiza parcialmente um documento existente. | Dados | Implementado | Sprint 3 |
| RF-031 | Exclusão de registro | Exclui um documento pelo identificador. | Dados | Implementado | Sprint 3 |
| RF-032 | Verificação de existência | Informa se existe um documento com o identificador consultado. | Dados | Implementado | Sprint 3 |
| RF-033 | Consulta com filtros | Consulta a coleção aplicando um ou mais filtros compostos por campo, operador e valor. | Dados | Implementado | Sprint 3 |
| RF-034 | Repositório de usuários | Disponibiliza operações de criação idempotente, consulta, verificação de existência e exclusão de perfis da coleção `users`, por meio do `UserRepository`. | Dados | Implementado | Sprint 3; FIX-025 |
| RF-074 | Ciclo de vida do perfil de usuário | Após a verificação do e-mail, cria idempotentemente o perfil ausente em `users/{uid}`, identificado pelo UID da conta e inicializado com o e-mail vigente no Firebase Authentication. Um perfil existente não é sobrescrito; eventual sincronização após alteração de e-mail permanece futura. A exclusão remove o documento sem excluir a conta Authentication. Uma falha de sincronização não encerra a sessão autenticada. | Dados | Implementado | FIX-025; [`user-profile.md`](../data/user-profile.md); [`firestore-authorization.md`](../security/firestore-authorization.md); ADR-030 |
| RF-035 | Conversão de timestamps | Converte valores `Timestamp` do Firestore em `Date` ao ler registros. | Dados | Implementado | Sprint 3 |
| RF-036 | Página Playground de desenvolvimento | Disponibiliza uma página protegida de demonstração manual de recursos compartilhados e integrações de desenvolvimento presentes na página, incluindo tema, Toast, Dialog, loading, botões, inputs, estado/logout de autenticação e requisições HTTP. O acesso exige usuário autenticado e e-mail verificado. A página não representa cobertura de testes automatizados nem funcionalidade de produção. | Desenvolvimento | Implementado | Sprint 3 e 4; FIX-005 e FIX-006 |
| RF-037 | CRUD Firestore no Playground | Disponibiliza no Playground, para desenvolvimento e teste manual, o componente `FirestoreTest` com ações de criação, consulta, atualização e exclusão na coleção dedicada `playground_users`. A presença da interface não comprova acesso ao Firestore remoto nem valida as Security Rules. | Desenvolvimento | Implementado | Sprint 3; FIX-002 e FIX-005 |

### 4.4 Componentes e recursos compartilhados

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RF-038 | Input reutilizável | Disponibiliza um campo de entrada compartilhado com label e integração com Reactive Forms; também oferece propriedades visuais e ícones configuráveis. | Interface | Implementado | Sprint 1 e 4 |
| RF-039 | Mensagens de erro de formulário | Exibe mensagens padronizadas por campo e associa o texto ao input via `aria-describedby`. | Interface | Implementado | Sprint 2 |
| RF-040 | Botão reutilizável | Disponibiliza um botão compartilhado com variantes e tamanhos configuráveis, suporte a ícones e estado de carregamento/desabilitado. | Interface | Implementado | Sprint 4 |
| RF-041 | Indicador de loading | Exibe spinner com tamanhos e texto opcional acessível. | Interface | Implementado | Sprint 4 |
| RF-042 | Overlay de loading global | Bloqueia a interação e exibe overlay enquanto houver operação global ativa. | Interface | Implementado | Sprint 4 |
| RF-043 | Notificações Toast | Exibe notificações tipadas, com posição, fila, limite de exibição e fechamento manual ou automático. | Interface | Implementado | Sprint 4 |
| RF-044 | Dialog acessível | Exibe diálogo modal com título, descrição, tamanhos, foco preso, fechamento por `Esc` e por overlay. | Interface | Implementado | Sprint 4 |
| RF-045 | Tema claro e escuro | Alterna o tema da aplicação e persiste a preferência no armazenamento local. | Interface | Implementado | Sprint 4 |
| RF-046 | Identidade visual configurável | Disponibiliza nome, descrição, logo, favicon e copyright por token de marca. | Interface | Implementado | Sprint 1 |
| RF-047 | Validação de CPF | Normaliza e valida CPF numérico com dígitos verificadores. | Validação | Implementado | Sprint 1 |
| RF-048 | Validação de CNPJ | Normaliza e valida CNPJ numérico e alfanumérico com dígitos verificadores. | Validação | Implementado | Sprint 1 |
| RF-049 | Validação de CPF ou CNPJ | Aceita o valor quando ele for um CPF válido ou um CNPJ válido. | Validação | Implementado | Sprint 1 |
| RF-050 | Validador de igualdade | Compara o valor de um campo com outro para validações como confirmação de senha. | Validação | Implementado | Sprint 1 e 2 |
| RF-051 | Mensagens padronizadas de validação | Traduz erros de validação em mensagens em português, incluindo obrigatoriedade, formato, tamanho, CPF, CNPJ e igualdade. | Validação | Implementado | Sprint 1 |

**Critério complementar — Tratamento de valores ausentes nos validadores documentais:**

Os validadores de CPF, CNPJ e CPF ou CNPJ devem considerar ausentes exclusivamente os valores `null`, `undefined` e string vazia (`''`). Os demais valores recebidos, incluindo `0`, `false` e `NaN`, devem ser convertidos para string e submetidos à validação documental. Controles desabilitados devem continuar sendo ignorados pelos validadores.

**Critério complementar — Política de controles desabilitados nos validadores compartilhados:**

Controles desabilitados ficam fora do processo de validação. Os validadores compartilhados devem retornar `null` quando o controle validado estiver desabilitado. Quando um validador depender de outros controles, também deve retornar `null` enquanto qualquer controle necessário à validação estiver desabilitado.

### 4.5 Integração HTTP

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RF-052 | Token Firebase em requisições HTTP | Quando há usuário autenticado, o interceptor obtém o ID token pelo Firebase Auth e adiciona `Authorization: Bearer <token>` somente às requisições HTTP cuja origem consta em `API_CONFIG.trustedOrigins`. A lógica de restrição está implementada, mas a lista está vazia na configuração atual; portanto, não há origem autorizada nem envio do token a uma API própria neste estado. | Integração | Implementado | Sprint 4; FIX-009; ADR-024 |
| RF-053 | Loading global em HTTP | Inicia e finaliza o loading global automaticamente no ciclo das requisições HTTP. | Integração | Implementado | Sprint 4 |
| RF-054 | Exceção de loading por requisição | Permite ignorar o loading global em requisições marcadas com `SKIP_LOADING`. | Integração | Implementado | Sprint 4 |

**Status de RF-052:** Implementado descreve a lógica do interceptor, coberta por testes para origens confiáveis e não confiáveis. A lista vazia significa que nenhuma origem está autorizada na configuração atual; não indica ausência da lógica de restrição nem integração ativa com uma API própria.

## 5. Requisitos não funcionais

Os requisitos desta seção possuem implementação total ou parcial no código atual. Requisitos planejados estão na seção 6.

### 5.1 Arquitetura e manutenibilidade

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RNF-001 | Organização por features | Separa infraestrutura em `core`, funcionalidades em `features` e recursos reutilizáveis em `shared`. | Arquitetura | Implementado | ADR-011 |
| RNF-002 | Componentes standalone | Componentes e rotas são standalone, sem NgModules de funcionalidade. | Arquitetura | Implementado | ADR-001 e Architecture |
| RNF-003 | Estado reativo com Signals | Serviços e componentes expõem estado por Signals e valores computados. | Arquitetura | Implementado | Architecture |
| RNF-004 | Tipagem estrita | O projeto compila com `strict`, `noImplicitReturns` e demais verificações do `tsconfig`. | Manutenibilidade | Implementado | `tsconfig.json` |
| RNF-005 | Injeção de dependências | Serviços e instâncias do Firebase são obtidos por injeção de dependências e tokens. | Arquitetura | Implementado | ADR-005 e ADR-022 |
| RNF-006 | Configuração separada da inicialização | A configuração do Firebase fica em arquivo dedicado e a inicialização ocorre em providers. | Arquitetura | Implementado | ADR-004 e ADR-022 |
| RNF-007 | Abstração de acesso a dados | `BaseRepository` delega a um `DataProvider`; `FirestoreDataProvider` implementa esse contrato. | Arquitetura | Implementado | ADR-012 |
| RNF-008 | Fachada de autenticação | O `AuthService` centraliza operações e estado de autenticação. | Arquitetura | Implementado | ADR-021 |
| RNF-009 | Interceptors funcionais | Interceptors HTTP são implementados com `HttpInterceptorFn`. | Arquitetura | Implementado | ADR-019 |
| RNF-010 | URLs independentes da estrutura | As rotas públicas são curtas e não refletem a estrutura interna de pastas. | Arquitetura | Implementado | ADR-013 |
| RNF-011 | Configuração Firebase sem environments | A configuração do Firebase usa arquivo dedicado, sem os arquivos de environment do Angular. | Arquitetura | Implementado | ADR-002 |
| RNF-012 | Ausência de serviço Firebase genérico | Cada integração é exposta por serviço específico, sem um `FirebaseService` genérico. | Arquitetura | Implementado | ADR-007 |
| RNF-013 | Consistência visual | A interface usa Spartan UI, Tailwind CSS e tokens semânticos de tema. | Interface | Implementado | ADR-008, ADR-009 e Design System |

### 5.2 Segurança

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RNF-014 | Persistência local da sessão | A sessão utiliza `browserLocalPersistence` do Firebase Auth. | Segurança | Implementado | ADR-022 e Sprint 4 |
| RNF-015 | Obtenção e envio restrito do token pelo Firebase SDK | O interceptor obtém o ID token por meio do Firebase Auth, sem armazenamento manual na interface, e só o envia a origens HTTP/HTTPS explicitamente listadas em `API_CONFIG.trustedOrigins`. A lógica de restrição está implementada; a lista está vazia no estado atual do repositório, portanto nenhuma origem está autorizada. A validação do token recebido pela futura API é responsabilidade do backend. | Integração | Implementado | ADR-020, ADR-024 e FIX-009 |
| RNF-016 | Proteção de navegação no cliente | Guards Angular controlam a navegação para rotas conforme o estado da sessão e a verificação de e-mail. Este requisito cobre a proteção de rotas no cliente e não substitui regras de segurança do Firebase. | Navegação | Implementado | Sprint 4 |
| RNF-017 | Exclusão de arquivos sensíveis do Git | O `.gitignore` exclui `.env`, `.env.*` e `/docs_firebase` do versionamento. | Segurança | Implementado | `.gitignore` |

### 5.3 Acessibilidade

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RNF-018 | Associação entre campos e erros | Inputs possuem label associada e `aria-describedby` apontando para a mensagem de erro. | Acessibilidade | Implementado | Sprint 2 |
| RNF-019 | Papéis e nomes acessíveis nos controles compartilhados | Os componentes compartilhados expõem roles e nomes/rótulos acessíveis quando aplicável, incluindo Dialog, Toast, loading/overlay, alternância de tema e botões de ícone. A conformidade global de acessibilidade é tratada separadamente em RNF-022. | Acessibilidade | Implementado | Sprint 4 |
| RNF-020 | Indicador de foco visível | Componentes interativos exibem foco visível com contraste, usando `focus-visible`. | Acessibilidade | Implementado | Design System |
| RNF-021 | Foco preso no diálogo | O Dialog usa `cdkTrapFocus`, foco inicial automático e fechamento por `Esc`. | Acessibilidade | Implementado | Sprint 4 |
| RNF-022 | Objetivo de acessibilidade WCAG 2.2 AA | O objetivo é avaliar as telas e componentes de produção conforme WCAG 2.2 nível AA. O Playground está fora do escopo de conformidade do produto. A conformidade não foi declarada e permanece sujeita a avaliação e registro de evidências. | Acessibilidade | A validar | FIX-017; Sprint 11; `docs/quality/accessibility.md` |

### 5.4 Responsividade e compatibilidade

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RNF-023 | Abordagem mobile first e breakpoints padrão | A documentação define abordagem mobile first e o projeto adota os cinco breakpoints padrão do Tailwind CSS 4 (`sm`, `md`, `lg`, `xl` e `2xl`), utilizando somente os necessários ao layout. | Responsividade | Implementado | ADR-028 e Design System |
| RNF-024 | Layout adaptável das telas de autenticação | As telas usam largura máxima, padding e centralização que se adaptam a diferentes viewports. | Responsividade | Implementado | Sprint 2 |
| RNF-025 | Uso de unidades flexíveis | Os layouts priorizam Flexbox, Grid e classes utilitárias do Tailwind. | Responsividade | Implementado | ADR-010 |
| RNF-026 | Metadados de viewport e idioma | O documento define `lang="pt-br"`, viewport e título. | Compatibilidade | Implementado | `src/index.html` |

### 5.5 Usabilidade e feedback

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RNF-027 | Idioma das mensagens da interface | Mensagens de erro de autenticação, validação e estados abrangidos pela aplicação são apresentadas em português. | Usabilidade | Implementado | Sprint 2 |
| RNF-028 | Indicação de operações em andamento | Formulários e componentes que implementam estado de carregamento indicam visualmente a operação em andamento e, quando aplicável, desabilitam a ação correspondente. | Usabilidade | Implementado | Sprint 4 |
| RNF-029 | Feedback de resultado das operações | Formulários e componentes apresentam feedback visual de erro ou confirmação nos fluxos implementados. No reenvio de verificação, há feedback de sucesso e erro, estado de carregamento local, bloqueio de chamadas duplicadas e possibilidade de nova tentativa após falha. | Usabilidade | Implementado | Sprint 2 e 4; FIX-003 |

### 5.6 Testabilidade e qualidade

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RNF-030 | Testes unitários com Vitest | O projeto configura e executa testes unitários com Vitest por meio de `npm run test:unit`. | Testabilidade | Implementado | ADR-014 e Sprint 4 |
| RNF-031 | Cobertura de testes de domínio no escopo inventariado | A política de testes da ADR-014 está atendida para o escopo inventariado em `src/app/shared/utils/`: validadores, mensagens de erro e limites de CPF/CNPJ. A validação da FIX-004 registrou 13 arquivos de teste e 140 testes aprovados. Esta evidência não declara cobertura integral de todo o domínio da aplicação. | Testabilidade | Parcialmente implementado | ADR-014 e FIX-004 |
| RNF-032 | Testes E2E existentes com Playwright | Os testes E2E cobrem acesso inicial, login válido e inválido, cadastro, recuperação de senha, verificação de e-mail, dashboard, logout, proteção de rotas e redirecionamento de usuários autenticados. Os projetos `mock-*` executam sem credenciais reais; os projetos `auth-*` usam login real no setup e reutilizam `storageState`. Os fluxos simulados usam interceptação fail-closed do Firebase Auth e os cenários priorizam roles, labels e nomes acessíveis. | Testabilidade | Implementado | ADR-023, ADR-025, ADR-026, ADR-029 e `docs/testing/e2e-strategy.md` |
| RNF-033 | Execução E2E em três engines | A configuração do Playwright define Chromium, Firefox e WebKit. | Testabilidade | Implementado | `playwright.config.ts` |
| RNF-034 | CI de build, testes unitários e E2E | O GitHub Actions executa build, testes unitários, type-check dos testes Playwright e E2E em `push` e `pull_request`. O job E2E é condicional à disponibilidade dos secrets. A execução normal do workflow foi validada em execuções históricas na FIX-020; não houve nova execução do GitHub Actions na implementação complementar local. | Qualidade | Implementado | ADR-027 e `ci.yml` |
| RNF-035 | Credenciais E2E via secrets | O CI injeta `E2E_USER_EMAIL` e `E2E_USER_PASSWORD` a partir de secrets quando disponíveis. Em Pull Requests de forks e de Dependabot sem secrets, a E2E é ignorada e build, testes unitários e type-check continuam executando. A configuração dos secrets e a conta foram confirmadas historicamente; o comportamento em forks/Dependabot não foi validado diretamente. | Testabilidade | Implementado | ADR-027 e `ci.yml` |

### 5.7 Desempenho

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RNF-036 | Carregamento sob demanda | As rotas usam `loadChildren` e `loadComponent` para carregar funcionalidades sob demanda. | Desempenho | Implementado | Sprint 2 e 5 |
| RNF-037 | Orçamentos de build | O build de produção define limites de aviso e de erro para o bundle inicial. | Desempenho | Implementado | `angular.json` |
| RNF-038 | Build no pipeline | O CI executa o build do projeto antes dos testes unitários e E2E. | Desempenho | Implementado | `ci.yml` |

### 5.8 Formatação e documentação

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RNF-039 | Formatação com Prettier | O repositório possui Prettier configurado e disponível como dependência. | Manutenibilidade | Implementado | `package.json` e `.prettierrc` |
| RNF-040 | Decisões arquiteturais registradas | As decisões arquiteturais relevantes são documentadas em ADRs. | Manutenibilidade | Implementado | `docs/adr/` |
| RNF-041 | Documentação de estado e planejamento | O repositório mantém documentos de estado, histórico de Sprints e planejamento. | Manutenibilidade | Implementado | `docs/` |

## 6. Requisitos planejados

Os requisitos desta seção constam em planejamento ou backlog, mas não possuem implementação correspondente no código atual. Eles não devem ser tratados como funcionalidades disponíveis.

### 6.1 Requisitos funcionais planejados

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RF-057 | Autenticação por telefone | Permite iniciar a autenticação informando um número de telefone. | Autenticação | Planejado | Sprint 7 |
| RF-058 | Validação de código SMS | Permite informar e validar o código de verificação enviado por SMS. | Autenticação | Planejado | Sprint 7 |
| RF-059 | Pesquisa de registros | Permite pesquisar registros nas listagens de dados. | Dados | Planejado | Sprint 8 |
| RF-060 | Paginação de registros | Permite navegar pelos registros em páginas. | Dados | Planejado | Sprint 8 |
| RF-061 | Ordenação de registros | Permite ordenar os registros exibidos. | Dados | Planejado | Sprint 8 |
| RF-063 | Estados vazios em listagens | Exibe estado visual específico quando não há registros para apresentar. | Interface | Planejado | Sprint 8 |
| RF-064 | Upload de imagens no Storage | Permite enviar imagens para o Firebase Storage. | Dados | Planejado | Sprint 9 |
| RF-065 | Preview de imagens | A Sprint 9 prevê preview para imagens associadas ao fluxo de upload; o momento em que o preview é exibido (antes ou depois do armazenamento) ainda não foi definido. | Interface | Planejado | Sprint 9 |
| RF-066 | Exclusão de arquivos no Storage | Permite excluir arquivos armazenados no Firebase Storage. | Dados | Planejado | Sprint 9 |
| RF-067 | Associação de arquivos a registros | Permite associar arquivos enviados a registros do Firestore. | Dados | Planejado | Sprint 9 |
| RF-068 | Publicação no Firebase Hosting | Permite publicar a aplicação no Firebase Hosting. | Publicação | Planejado | Sprint 10 |
| RF-069 | Deploy da aplicação | Permite executar o processo de deploy da aplicação preparada para publicação. | Publicação | Planejado | Sprint 10 |
| RF-070 | Dashboard com indicadores e estatísticas | Exibe indicadores e estatísticas no dashboard. | Interface | Planejado | Backlog |
| RF-071 | Compressão de imagens | Comprime imagens antes do upload. | Desempenho | Planejado | Backlog |
| RF-072 | Upload com progresso | Exibe o progresso de uploads de arquivos. | Interface | Planejado | Backlog |
| RF-073 | Drag & drop de arquivos | Permite selecionar e enviar arquivos por arrastar e soltar. | Interface | Planejado | Backlog |

### 6.2 Requisitos não funcionais planejados

| ID | Título | Descrição verificável | Categoria | Status | Referência |
|---|---|---|---|---|---|
| RNF-042 | Regras de segurança do Firebase | Define e aplica regras de segurança para os serviços Firebase utilizados. | Segurança | Planejado | Sprint 10 |
| RNF-043 | Checklist de publicação documentado | Mantém um checklist documentado para verificação antes da publicação. A existência do checklist e sua execução são resultados distintos; o checklist ainda não foi apresentado no repositório. | Qualidade | Planejado | Sprint 10 |

## 7. Observações e limitações

### 7.1 Inconsistências entre documentação e implementação

| Item | Descrição | Evidência |
|---|---|---|
| 1 | A Sprint 10 lista “Build de Produção”, enquanto a CI já executa `npm run build`. A CI comprova o build, mas não a preparação completa, configuração de Hosting, publicação, checklist ou verificação pós-publicação. | `docs/sprints/sprint-planning.md`; `.github/workflows/ci.yml`; `angular.json`; FIX-019 |
| 2 | `Login` usa o atributo nativo `autofocus` e mantém um método privado `getLoginErrorMessage()` aparentemente sem uso; o tratamento atual de erros está centralizado em `auth.errors.ts`. São observações técnicas, não defeitos de requisito confirmados pelas FIXs. | `src/app/features/auth/pages/login/login.html`; `login.ts`; `src/app/core/auth/auth.errors.ts` |
| 3 | Os campos de senha e confirmação no cadastro usam `autocomplete="current-password"`. Preservado como observação técnica; não constitui conclusão de uma FIX nem cria requisito novo. | `src/app/features/auth/pages/register/register.html` |

As divergências históricas sobre Lazy Loading, Playground, estrutura arquitetural, breakpoints, validação manual da Sprint 3, rótulo de recuperação, limpeza de erro e feedback de reenvio foram tratadas pelas FIX-001 a FIX-009 e pela ADR-028. Permanecem registradas no histórico do `remediation-backlog.md`, não como inconsistências atuais.

### 7.2 Limitações conhecidas

- Somente os projetos E2E `auth-*` dependem de `E2E_USER_EMAIL` e `E2E_USER_PASSWORD`; os projetos `mock-*` podem ser executados sem essas credenciais. Em forks/Dependabot sem secrets, a E2E continua sendo ignorada pelo workflow.
- A política de testes da ADR-014 está demonstravelmente atendida para o escopo inventariado em `src/app/shared/utils/` (13 arquivos e 140 testes aprovados na FIX-004). Essa evidência não declara cobertura integral de todo o domínio da aplicação; a cobertura de componentes e infraestrutura tem escopo próprio.
- Não há auditoria de acessibilidade concluída nem declaração de conformidade WCAG. O objetivo WCAG 2.2 AA e o escopo de produção estão definidos em `docs/quality/accessibility.md`; o Playground está fora do escopo de conformidade do produto.
- O dashboard é um placeholder e não apresenta indicadores ou estatísticas.
- Firebase Storage e Firebase Hosting foram confirmados como não habilitados no levantamento externo da FIX-013. A regra temporária do Firestore verificada naquele momento expirava em 05/11/2026; sua vigência posterior não foi reconfirmada. Não há configuração ou regras Firebase versionadas no repositório.
- O Toast e o Dialog são utilizados no Playground, mas não integram os fluxos de autenticação.
- A redefinição de senha envia o e-mail do Firebase; a definição da nova senha ocorre fora da aplicação, na página hospedada pelo Firebase.
- O CRUD manual está disponível na interface do Playground pela coleção `playground_users`. Os testes automatizados usam mocks e não validam o Firestore remoto nem as Security Rules.
- Não há ESLint configurado; o projeto adota Prettier para formatação.
- A configuração do Firebase está versionada em `src/app/core/config/firebase.config.ts`, conforme a ADR-002, sem separação por environments.

### 7.3 Pendências de confirmação e definição

- **Validação do token pela API:** o AuthInterceptor restringe o envio do token às origens configuradas em `API_CONFIG.trustedOrigins`, cuja lista está vazia atualmente. Quando uma API própria for desenvolvida, o backend deverá validar o token com Firebase Admin SDK; esse trabalho permanece no backlog futuro.
- **Configurações externas do Firebase:** a proteção contra enumeração foi confirmada no Firebase Console e validada manualmente na FIX-012; contas existentes e inexistentes receberam a mesma mensagem. A FIX-013 confirmou Authentication e Firestore ativos e registrou historicamente as regras temporárias; a validade da regra com expiração em 05/11/2026 não foi reconfirmada depois dessa data. A FIX-021 permanece responsável pelas regras definitivas.
- **Melhorias de listagem (Sprint 8):** o planejamento cita melhorias além de pesquisa, paginação, ordenação e estados vazios, mas não define critérios. Mantido como ponto de escopo, não como requisito catalogado.
- **Otimizações adicionais de performance e melhorias adicionais de interface:** itens genéricos do backlog sem critérios verificáveis. Não estão catalogados como requisitos até que o escopo seja definido. O lazy loading existente permanece em RNF-036.
- **Publicação:** critérios verificáveis, checklist e verificação pós-publicação permanecem vinculados ao planejamento futuro da Sprint 10. A validação de build pela CI não comprova a execução dessas etapas. As regras definitivas do Firestore permanecem sob responsabilidade da FIX-021.

### 7.4 Considerações para a matriz de rastreabilidade

- A matriz deverá relacionar cada RF e RNF às evidências de implementação, testes, Sprints e ADRs.
- Requisitos com status **Parcialmente implementado** e **A validar** devem receber atenção especial na matriz.
- A existência de teste não deve ser usada como critério isolado de validação; a matriz deve distinguir implementação, cobertura de teste e validação.
- Os itens planejados devem ser rastreados ao planejamento ou backlog, sem serem apresentados como entregues.

## 8. Referências

- `docs/Architecture-v1.0.md`
- `docs/project-status.md`
- `docs/adr/ADR-001` a `docs/adr/ADR-031`
- `docs/testing/e2e-strategy.md`
- `docs/ci/secrets.md`
- `docs/sprints/sprints.md`
- `docs/sprints/sprint-planning.md`
- `docs/sprints/backlog.md`
- `docs/ui/design-system/`
- `src/app/`
- `tests/`
- `.github/workflows/ci.yml`
- `angular.json`, `package.json`, `tsconfig.json` e `playwright.config.ts`
