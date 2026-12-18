# Firebase Starter

# Histórico das Sprints

Este documento registra o histórico das Sprints executadas durante o desenvolvimento do Firebase Starter.

Os itens concluídos registram as entregas e evidências verificadas de cada Sprint, sem substituir os documentos de requisitos, arquitetura ou decisões técnicas.

---

## Sprint 1 — Brand e base de autenticação

**Status: concluída.**

- Brand.
- Auth Base.
- Documents.
- Forms Utils.

---

## Sprint 2 — Formulários e fluxos de autenticação

**Status: concluída.**

- FormErrorComponent.
- Login, Register e Forgot Password.
- Autofoco.
- Mostrar e ocultar senha.
- Verificação de e-mail.

---

## Sprint 3 — Dados, Firestore e CRUD

**Status: concluída.**

- Entity, Collections e QueryFilter.
- DataProvider e Firestore.
- FirestoreDataProvider.
- CRUD Base.
- BaseRepository e UserRepository.
- Repository Pattern.
- Playground de Desenvolvimento.
- CRUD validado ponta a ponta.

---

## Sprint 4 — Design System, serviços e testes

**Status: concluída.**

- Design System.
- Loading, Dialog e Toast.
- Buttons e Spinner.
- Firebase Auth e persistência.
- Guards e HTTP Interceptors.
- Testes do Playground.
- ADRs.

---

## Sprint 5 — E2E e CI

**Status: concluída.**

- Testes E2E.
- CI e GitHub Actions.
- Documentação.

---

## Sprint 6 — Autenticação com Google

**Status: concluída.**

### Objetivo

Adicionar autenticação por uma conta Google utilizando o Firebase Authentication e integrá-la aos fluxos de autenticação existentes.

### Entregas

- Ação de login Google na tela de Login, integrada ao `AuthService`.
- Autenticação por popup com `GoogleAuthProvider` e `signInWithPopup()`.
- Reutilização do mecanismo `execute()` para Loading, limpeza de erros anteriores e mapeamento centralizado de falhas.
- Integração ao estado observado pelo Firebase Auth, guards, navegação ao dashboard e sincronização de perfil existente.
- Configuração de `browserPopupRedirectResolver` em `initializeAuth()`, preservando `browserLocalPersistence`.
- Cobertura unitária do serviço, do mapeamento de erros e do componente Login; cobertura E2E mockada da ação na tela.

### Validação

- 304 testes unitários aprovados; os 15 testes específicos do componente Login também passaram em execução isolada.
- 96 testes E2E mockados aprovados nos projetos Chromium, Firefox e WebKit.
- `git diff --check` sem problemas nos arquivos de teste.
- Validação manual informada: login com conta Google existente e, em seguida, login com e-mail e senha da mesma conta.

### Limitação de validação

A suíte E2E autenticada não foi executada. Os testes E2E mockados não abrem uma janela OAuth nem dependem de uma conta Google; a integração com o SDK é coberta pelos testes unitários e a autenticação foi validada manualmente.
