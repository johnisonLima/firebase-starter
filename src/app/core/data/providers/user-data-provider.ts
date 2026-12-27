import { User } from '../models/user';

export type EnsureProfileResult =
  | 'created'
  | 'already-existed';

export type UserProfileData = Omit<User, 'id'>;

export interface UserDataProvider {
  ensureProfile(
    uid: string,    
    profile: UserProfileData
  ): Promise<EnsureProfileResult>;

  findById(uid: string): Promise<User | null>;

  delete(uid: string): Promise<void>;

  exists(uid: string): Promise<boolean>;
}