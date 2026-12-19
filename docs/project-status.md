# Estado do projeto

## Visão geral

O Firebase Starter é uma aplicação de referência e template para estudar e iniciar aplicações com Angular e Firebase, com arquitetura organizada por funcionalidades e decisões técnicas documentadas. As seis primeiras sprints estão concluídas. As Sprints 7 a 11 permanecem planejadas.

## Stack tecnológica

- Angular 21, TypeScript 5.9 e Angular Router, com componentes standalone e Signals.
- Firebase SDK 12: Authentication e Cloud Firestore.
- Tailwind CSS 4, Spartan UI e ícones Lucide.
- Vitest, Playwright e Prettier 3.
- GitHub Actions para build e testes em CI.

## Arquitetura

A aplicação organiza funcionalidades em `src/app/features`, infraestrutura e serviços globais em `src/app/core`, e recursos reutilizáveis em `src/app/shared`. As rotas usam carregamento sob demanda com `loadChildren` e `loadComponent`.

Componentes standalone e Signals aparecem no código. Para persistência, `BaseRepository` delega a uma interface `DataProvider`; `FirestoreDataProvider` implementa essa abstração com Cloud Firestore. A configuração e os providers do Firebase ficam em `core`, sem uma API intermediária identificada.

## Funcionalidades implementadas

- **Autenticação:** cadastro, login com e-mail e senha, login com Google por popup, logout, recuperação de senha e verificação de e-mail por Firebase Authentication. O login Google utiliza `GoogleAuthProvider` e `signInWithPopup()` no `AuthService`; o serviço reutiliza o tratamento centralizado de Loading e erros e integra-se ao estado de autenticação, aos guards, à navegação e à sincronização existente do perfil. A infraestrutura configura `browserPopupRedirectResolver` em `initializeAuth()` e mantém `browserLocalPersistence`.
- **Perfil de usuário — FIX-025 (concluída em 18/11/2026):** após confirmação da verificação de e-mail, o perfil é criado idempotentemente em `users/{uid}`, identificado pelo UID do Firebase Authentication e contendo inicialmente o e-mail oficial. A sincronização também ocorre quando o estado de autenticação/verificação é observado, sem depender somente do botão “Já verifiquei”. Falhas de sincronização não encerram a sessão nem alteram o estado global de autenticação. Excluir o perfil remove somente o documento Firestore, sem excluir a conta Authentication. A integração não alterou as Security Rules da FIX-021. Detalhes em [`data/user-profile.md`](data/user-profile.md), [`security/firestore-authorization.md`](security/firestore-authorization.md) e no [registro da FIX-025](requirements/remediation-backlog.md#fix-025--integração-do-perfil-de-usuário-com-firebase-authentication-e-cloud-firestore-concluída).
- **Firestore:** a abstração genérica de dados oferece criação, consulta por ID, listagem, existência, atualização, exclusão e consulta por filtros. O repositório de perfil `UserRepository` oferece criação idempotente, consulta por UID, verificação de existência e exclusão do documento de perfil. Para finalidades exclusivas de desenvolvimento e teste, o componente `FirestoreTest` está integrado à página do Playground, disponibilizando interface para execução das operações CRUD sobre a coleção de testes dedicada `playground_users`. O acesso à rota `/playground` é protegido pelos guards `authGuard` e `emailVerifiedGuard`. Por se tratar de um recurso de apoio ao desenvolvimento, essa interface não constitui funcionalidade de produção nem representa validação ou aprovação definitiva das Security Rules no Firestore.
- **FIX-021 — Firestore Security Rules (concluída tecnicamente em 12/11/2026):** regras locais implementadas, versionadas e auditadas conforme a matriz de [ADR-030](adr/ADR-030-autorizacao-de-perfis-por-custom-claims-do-firebase-authentication.md) e [`security/firestore-authorization.md`](security/firestore-authorization.md). Os 35 testes em 7 arquivos e o type-check passaram localmente no Firestore Emulator; `git diff --check` passou. A integração Angular do ciclo de vida de perfil foi transferida para a FIX-025; as falhas E2E que motivaram a FIX-026 foram corrigidas nessa correção, sem alterar as regras locais. Nenhuma publicação remota foi feita; o estado atual do projeto Firebase não foi confirmado.
- **Recursos compartilhados:** formulário e mensagens de erro, autofocus, botões, inputs, spinner/loading, Toast, Dialog e alternância de tema.
- **Requisições HTTP:** interceptors funcionais configurados para token Firebase nas requisições autenticadas e controle do loading global, com opção para ignorá-lo.
- **Acesso a rotas:** guards para visitante, autenticação e verificação de e-mail.

## Qualidade e testes

- **Vitest:** testes unitários configurados pelo Angular (`npm run test:unit`), cobrindo `AuthService`, erros de autenticação, guards, páginas de autenticação, dashboard, Playground e utilitários compartilhados.
- **Sprint 6 — validação:** 304 testes unitários aprovados, incluindo 15 testes do componente Login em execução isolada; 96 testes E2E mockados aprovados nos projetos Chromium, Firefox e WebKit; `git diff --check` dos arquivos de teste sem problemas. A suíte E2E autenticada não foi executada. A validação manual informada confirmou login com uma conta Google existente e autenticação posterior com e-mail e senha da mesma conta. O registro completo está em [`sprints/sprints.md`](sprints/sprints.md#sprint-6--autenticação-com-google).
- **Playwright:** testes E2E em `tests/playwright/`, executados por `npm run test:e2e`, com Chromium, Firefox e WebKit. A suíte cobre acesso inicial, login, cadastro, recuperação de senha, verificação de e-mail e criação do perfil com mock do Firestore, dashboard, logout, proteção de rotas e redirecionamento de usuários autenticados. O projeto `setup` realiza login real com conta dedicada e gera `storageState`; os fluxos simulados usam interceptação fail-closed do Firebase Auth. A estratégia está em [`testing/e2e-strategy.md`](testing/e2e-strategy.md).
- **FIX-026 (encerrada em 13/11/2026):** `npm start` usa Firebase real; `npm run start:emulators` ativa Auth/Firestore Emulator explicitamente. Os testes mockados e autenticados são separados e executam em Chromium, Firefox e WebKit; CI executa mocks sem secrets e auth com os secrets existentes. Passaram localmente 63 testes mockados, 10 autenticados, 73 na suíte completa, 231 unitários, build e type-checks. O workflow atualizado também passou no GitHub Actions. Ver [ADR-031](adr/ADR-031-selecao-explicita-dos-firebase-emulators.md) e [`testing/e2e-strategy.md`](testing/e2e-strategy.md).
- **FIX-025 — validação final:** 293/293 testes Vitest, 35/35 testes Firestore Rules, 106/106 testes Playwright nos três navegadores, três execuções consecutivas de Vitest com 293/293, type-checks Firestore e Playwright, build e `git diff --check` aprovados. A revisão independente do Antigravity aprovou a conclusão em 18/11/2026, avaliando o commit `05f3fcd`. O Antigravity validou Chromium e WebKit; não iniciou Firefox por limitação do sandbox (`clone() ENOSYS`), sem apontar falha do navegador ou da implementação. A execução do Codex cobriu os três navegadores.
- **Firestore Security Rules:** 35 testes em 7 arquivos, com Vitest isolado e comandos `npm run test:firestore-rules` e `npm run type-check:firestore-tests`. Type-check e suíte passaram localmente em 12/11/2026 somente no Firestore Emulator, project ID `demo-firebase-starter-rules`; não houve acesso a projeto real nem deploy.
- **GitHub Actions:** `.github/workflows/ci.yml` preserva `push` e `pull_request`; configura Node.js 22, Java 21 (Temurin) e Firebase CLI local 15.35.0. Os testes Firestore usam `demo-firebase-starter-rules`, sem secrets E2E. O workflow atualizado, com jobs E2E mock e autenticado separados, passou no GitHub Actions. O run histórico [#118](https://github.com/johnisonLima/firebase-starter/actions/runs/43317356549) antecede as correções e permanece como registro da falha original.
- **Prettier:** dependência e configuração `.prettierrc` presentes. ESLint não está configurado.

A validação da FIX-020 registrou historicamente 220 testes unitários e 67 execuções E2E aprovadas nos três navegadores. Essa execução anterior não valida as alterações posteriores do CI nem as regras atuais.

## Documentação

- [`Architecture-v1.0.md`](Architecture-v1.0.md) registra a visão arquitetural e os princípios do projeto.
- `docs/adr/` contém 31 ADRs, da ADR-001 à ADR-031, incluindo decisões de arquitetura, dados, autenticação, autorização, interceptors, Playwright e estratégia de testes E2E e CI.
- [`testing/e2e-strategy.md`](testing/e2e-strategy.md) documenta a estratégia de testes end-to-end.
- [`ci/secrets.md`](ci/secrets.md) documenta os secrets necessários ao CI.
- [`sprints/sprints.md`](sprints/sprints.md) registra o histórico das Sprints 1 a 6 concluídas.
- [`requirements/requirements.md`](requirements/requirements.md) cataloga requisitos implementados, parcialmente implementados, planejados e a validar.
- [`requirements/remediation-backlog.md`](requirements/remediation-backlog.md) registra as FIXs e suas evidências.
- [`data/user-profile.md`](data/user-profile.md) descreve o contrato do perfil de usuário.
- [`security/firestore-authorization.md`](security/firestore-authorization.md) documenta as regras locais e a matriz de autorização do Firestore.
- [`sprints/sprint-planning.md`](sprints/sprint-planning.md) registra a Sprint 6 concluída e o planejamento das Sprints 7 a 11.
- [`sprints/backlog.md`](sprints/backlog.md) registra as funcionalidades futuras ainda sem Sprint definida.
- `docs/ui/design-system/` documenta iconografia, cores, tipografia, espaçamento, bordas, sombras, responsividade, estados e princípios de componentes.

## Pendências e limitações conhecidas

- **Obrigatório:** não há pendência registrada para as Sprints 1 a 5.
- **Regras remotas do Firestore:** as regras locais estão implementadas, versionadas e auditadas. Não foram publicadas nesta tarefa e o estado atual do Firebase remoto não foi verificado. Publicação e verificação remota permanecem fora do escopo concluído da FIX-021 e dependem de autorização específica.
- **Planejado:** as Sprints 7 a 11 seguem planejadas. Firebase Cloud Storage e Firebase Hosting ainda não estão habilitados/configurados no projeto.
- A interface CRUD do Playground usa `playground_users`, fora do escopo das regras `users/{uid}` da FIX-021. Nenhuma regra para essa coleção foi adicionada; autorização dessa interface depende de configuração própria e não altera a matriz de perfis.
- Não há configuração de ESLint identificada.
- A execução E2E autenticada depende de uma conta de teste verificada e dos secrets correspondentes no CI.
- **Pendência documental independente:** `firestore-debug.log` foi reescrito pelo Firebase durante a validação dos emuladores. O conteúdo anterior não foi restaurado; revisar separadamente, sem vincular essa ocorrência à FIX-026 encerrada.
- O comportamento do workflow em Pull Requests de fork e de Dependabot sem secrets ainda não foi validado diretamente.

Lazy loading já é usado nas rotas. Não é uma pendência.

## Próximos passos

O backlog reúne funcionalidades futuras ainda sem Sprint definida. A adoção deve ser decidida conforme os objetivos do projeto; esses itens não são compromissos assumidos.
