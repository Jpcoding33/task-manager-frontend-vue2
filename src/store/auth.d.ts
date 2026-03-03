export interface User {
  name: string;
  email: string;
  role: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export const authStore: {
  readonly state: AuthState;
  setUser(user: User): void;
  clearUser(): void;
  fetchUser(): Promise<void>;
};
