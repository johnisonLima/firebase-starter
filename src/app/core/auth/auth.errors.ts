import { FirebaseError } from 'firebase/app';

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'Este e-mail já está em uso.',
  'auth/invalid-email': 'O e-mail informado é inválido.',
  'auth/invalid-credential': 'E-mail ou senha inválidos.',
  'auth/user-disabled': 'Esta conta foi desativada.',
  'auth/too-many-requests': 'Muitas tentativas. Tente novamente mais tarde.',
  'auth/network-request-failed': 'Erro de conexão. Verifique sua internet.',

  // Google Authentication
  'auth/popup-closed-by-user': 'A janela de autenticação foi fechada antes da conclusão.',
  'auth/popup-blocked': 'O navegador bloqueou a janela de autenticação.',
  'auth/cancelled-popup-request': 'Uma solicitação de autenticação foi cancelada.',
  'auth/account-exists-with-different-credential': 'Já existe uma conta cadastrada com outro método de autenticação.',
  'auth/operation-not-allowed': 'Este método de autenticação não está habilitado.',
  'auth/unauthorized-domain': 'Este domínio não está autorizado para autenticação.',
  'auth/argument-error': 'Erro de argumento na autenticação.',
};

export function getAuthErrorMessage(error: unknown): string {
  if (!(error instanceof FirebaseError)) {
    return 'Ocorreu um erro inesperado.';
  }

  return AUTH_ERROR_MESSAGES[error.code] ?? 'Ocorreu um erro durante a autenticação.';
}