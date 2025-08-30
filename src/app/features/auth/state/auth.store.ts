import { computed } from '@angular/core';
import {
  signalStore,
  withState,
  withComputed,
  withMethods,
  patchState,
} from '@ngrx/signals';
import { withDevtools } from '@angular-architects/ngrx-toolkit';

type AuthState = {
  token: string | null;
  pending: boolean;
  error: string | null;
};

const INITIAL: AuthState = { token: null, pending: false, error: null };

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withDevtools('auth'),
  withState<AuthState>(INITIAL),
  withComputed(({ token }) => ({
    isAuthenticated: computed(() => !!token()),
  })),
  withMethods((store) => ({
    setToken(token: string) {
      patchState(store, { token });
    },
    clearToken() {
      patchState(store, { token: null });
    },
    setPending(pending: boolean) {
      patchState(store, { pending });
    },
    setError(error: string | null) {
      patchState(store, { error });
    },
  }))
);
