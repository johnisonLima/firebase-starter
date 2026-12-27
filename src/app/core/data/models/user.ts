import { Entity } from './entity';

export interface User extends Entity {
  email?: string;
  phone?: string;

  name?: string;
  birthDate?: string;
  gender?: string;
  neighborhood?: string;
  city?: string;
  state?: string;
  photoURL?: string;
}