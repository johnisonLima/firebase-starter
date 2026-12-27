import { Injectable, computed, inject, signal } from '@angular/core';
import { createUserWithEmailAndPassword, 
      sendEmailVerification, 
      sendPasswordResetEmail, 
      signInWithEmailAndPassword, 
      signOut, 
      User, 
      GoogleAuthProvider,
      signInWithPopup, 
      onIdTokenChanged
} from 'firebase/auth';
import { getAuthErrorMessage } from './auth.errors';

import { FIREBASE_AUTH } from '../firebase/firebase.tokens';
import { UserRepository } from '@core/data/repositories/user.repository';
import { UserProfileData } from '@core/data/providers/user-data-provider';

export type AuthState =   
  | 'unknown'
  | 'authenticated'
  | 'unauthenticated';

export type ProfileSyncState =
  | 'idle'
  | 'syncing'
  | 'synced'
  | 'error';

export type AuthorizationState =
  | 'unknown'
  | 'authorized'
  | 'verification-required'
  | 'unsupported-provider'
  | 'error';

export type AuthProvider =
  | 'password'
  | 'google.com'
  | 'phone'
  | 'custom'
  | 'unknown';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly auth = inject(FIREBASE_AUTH);

  private readonly _user = signal<User | null>(null);
  private readonly _emailVerified = signal(false);
  private readonly _loading = signal(true);
  private readonly _error = signal<string | null>(null);

  private readonly _authState = signal<AuthState>('unknown');
  private readonly _authorizationState = signal<AuthorizationState>('unknown');
  private readonly _authProvider = signal<AuthProvider>('unknown');

  private _resolveAuthInitialization!: () => void;

  private readonly _profileSyncState = signal<ProfileSyncState>('idle');
  private readonly _profileSyncError = signal<unknown | null>(null);

  private _authSessionVersion = 0;
  private _pendingOperations = 0;

  readonly user = this._user.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly authState = this._authState.asReadonly();
  readonly authorizationState = this._authorizationState.asReadonly();
  readonly authProvider = this._authProvider.asReadonly();

  readonly isAuthorized = computed(
    () => this.authorizationState() === 'authorized'
  );

  readonly isAuthenticated = computed(() => this.user() !== null);
  readonly userName = computed(() => this.user()?.displayName ?? '');
  readonly userEmail = computed(() => this.user()?.email ?? '');
  readonly photoURL = computed(() => this.user()?.photoURL ?? '');
  readonly emailVerified = this._emailVerified.asReadonly();

  private readonly userRepository = inject(UserRepository);

  readonly profileSyncState = this._profileSyncState.asReadonly();
  readonly profileSyncError = this._profileSyncError.asReadonly();

  constructor() {
    onIdTokenChanged(this.auth, async user => {

      const sessionVersion = ++this._authSessionVersion;

      this._user.set(user);
      this._emailVerified.set(user?.emailVerified ?? false);

      this._authState.set(
        user
          ? 'authenticated'
          : 'unauthenticated'
      );

      if (user) {
         await this.evaluateAuthorization(user, sessionVersion);

        if (!this.isCurrentSession(user, sessionVersion)) {
          return;
        }

        await this.ensureUserProfile(user, sessionVersion);

      } else {
        this._authorizationState.set('unknown');
        this._authProvider.set('unknown');

        this._profileSyncState.set('idle');
        this._profileSyncError.set(null);
      }

      if (sessionVersion !== this._authSessionVersion) {
        return;
      }

      this.updateLoadingState();

      this._resolveAuthInitialization();
    });
  }

  private readonly _authInitialized = new Promise<void>(resolve => {
    this._resolveAuthInitialization = resolve;
  });

  async waitForAuthInitialization(): Promise<void> {
    await this._authInitialized;
  }

  async login(email: string, password: string): Promise<void> {
    await this.execute(() =>
      signInWithEmailAndPassword(this.auth, email, password)
    );
  }

  async loginWithGoogle(): Promise<void> {
    await this.execute(() =>
      signInWithPopup(
        this.auth,
        new GoogleAuthProvider()
      )
    );
  }

  async register(email: string, password: string): Promise<void> {
    await this.execute(() =>
      createUserWithEmailAndPassword(this.auth, email, password)
    );
  }

  async sendEmailVerification(): Promise<void> {

    const user = this.auth.currentUser;

    if (!user) {
      throw new Error('No authenticated user.');
    }

    await this.execute(() => sendEmailVerification(user));

  }

  async logout(): Promise<void> {
    await this.execute(() => signOut(this.auth));
  }

  async resetPassword(email: string): Promise<void> {
    await this.execute(() =>
      sendPasswordResetEmail(this.auth, email)
    );
  }

  async reloadUser(): Promise<void> {

    const user = this.auth.currentUser;

    if (!user) {
      return;
    }

    const sessionVersion = this._authSessionVersion;

    await this.execute(() => user.reload());

    // Verifica se a sessão continua sendo a mesma.
    if (!this.isCurrentSession(user, sessionVersion)) {
      return;
    }

    await this.execute(() => user.getIdToken(true));    

    const currentUser = this.auth.currentUser;

    this._user.set(currentUser);

    // O SDK muta a instância do usuário no reload. Atualizamos o signal
    // derivado explicitamente para que os guards reajam à nova verificação.
    this._emailVerified.set(currentUser?.emailVerified ?? false);

    if (currentUser) {
      await this.ensureUserProfile(currentUser, sessionVersion);
    }

  }

  async getIdToken(): Promise<string | null> {
    const user = this.auth.currentUser;

    if (!user) {
      return null;
    }

    return user.getIdToken();
  }

  clearError(): void {
    this._error.set(null);
  }

  private async execute<T>(action: () => Promise<T>): Promise<T> {
    this._pendingOperations += 1;
    this._loading.set(true);
    this._error.set(null);

    try {
      return await action();
    } catch (error) {
      this._error.set(getAuthErrorMessage(error));
      throw error;
    } finally {
      this._pendingOperations -= 1;
      this.updateLoadingState();
    }
  }

  private updateLoadingState(): void {
    this._loading.set(this._pendingOperations > 0);
  }

  private async ensureUserProfile(user: User, sessionVersion: number): Promise<void> {

    if (!this.isCurrentSession(user, sessionVersion)) {
      return;
    }

    const profile: UserProfileData = {
      ...(user.email && { email: user.email }),
      ...(user.phoneNumber && { phone: user.phoneNumber }),
      ...(user.displayName && { name: user.displayName }),
      ...(user.photoURL && { photoURL: user.photoURL }),
    };

    this._profileSyncState.set('syncing');
    this._profileSyncError.set(null);

    try {
      await this.userRepository.ensureProfile(user.uid, profile);

      if (!this.isCurrentSession(user, sessionVersion)) {
        return;
      }

      this._profileSyncState.set('synced');

    } catch (error) {

      if (!this.isCurrentSession(user, sessionVersion)) {
        return;
      }

      this._profileSyncError.set(error);
      this._profileSyncState.set('error');
    }
  }

  private isCurrentSession(
    user: User,
    sessionVersion: number
  ): boolean {
    return (
      sessionVersion === this._authSessionVersion &&
      this.auth.currentUser?.uid === user.uid
    );
  }

  private async evaluateAuthorization(user: User, sessionVersion: number): Promise<void> {
    this._authorizationState.set('unknown');
    this._authProvider.set('unknown');

    try {
      const tokenResult = await user.getIdTokenResult();

      if (!this.isCurrentSession(user, sessionVersion)) {
        return;
      }

      const provider = tokenResult.signInProvider;

      switch (provider) {
        case 'password':
          this._authProvider.set('password');
          this._authorizationState.set(
            tokenResult.claims['email_verified'] === true
              ? 'authorized'
              : 'verification-required'
          );
          break;

        case 'google.com':
          this._authProvider.set('google.com');
          this._authorizationState.set(
            tokenResult.claims['email_verified'] === true
              ? 'authorized'
              : 'verification-required'
          );
          break;

        case 'phone':
          this._authProvider.set('phone');
          this._authorizationState.set(
            typeof tokenResult.claims['phone_number'] === 'string' &&
            tokenResult.claims['phone_number'].length > 0
              ? 'authorized'
              : 'verification-required'
          );
          break;

        case 'custom':
          this._authProvider.set('custom');
          this._authorizationState.set(
            tokenResult.claims['whatsapp_verified'] === true
              ? 'authorized'
              : 'verification-required'
          );
          break;

        default:
          this._authProvider.set('unknown');
          this._authorizationState.set('unsupported-provider');
          break;
      }
    } catch {
      if (!this.isCurrentSession(user, sessionVersion)) {
        return;
      }

      this._authProvider.set('unknown');
      this._authorizationState.set('error');
    }
  }
}
