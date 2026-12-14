import type { AuthProvider } from 'react-admin';
import { env } from '@/config/env';
import { decodeJwt, getRoles, isExpired, type JwtPayload } from './jwt';
import { tokenStorage } from './tokenStorage';

const hasAdminRole = (payload: JwtPayload) =>
  getRoles(payload).some((role) => env.adminRoles.includes(role));

function messageForStatus(status: number): string {
  if (status === 400 || status === 401) return 'Nieprawidłowy e-mail lub hasło.';
  if (status === 403) return 'Brak uprawnień do panelu administratora.';
  if (status === 429) return 'Zbyt wiele prób logowania. Spróbuj ponownie za chwilę.';
  if (status >= 500) return 'Błąd serwera. Spróbuj ponownie później.';
  return 'Nie udało się zalogować.';
}

export const authProvider: AuthProvider = {
  async login({ username, password }) {
    let response: Response;

    try {
      response = await fetch(`${env.apiUrl}${env.authLoginPath}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: username, password }),
      });
    } catch {
      throw new Error('Brak połączenia z serwerem. Spróbuj ponownie później.');
    }

    if (!response.ok) {
      throw new Error(messageForStatus(response.status));
    }

    const data = (await response.json().catch(() => null)) as {
      accessToken?: string;
      token?: string;
    } | null;
    const token = data?.accessToken ?? data?.token;

    if (!token) {
      throw new Error('Serwer zwrócił nieprawidłową odpowiedź.');
    }

    const payload = decodeJwt(token);

    if (!payload || isExpired(payload)) {
      throw new Error('Otrzymano nieprawidłowy token.');
    }

    if (!hasAdminRole(payload)) {
      throw new Error('Brak uprawnień do panelu administratora.');
    }

    tokenStorage.set(token);
  },

  async logout() {
    tokenStorage.clear();
  },

  async checkAuth() {
    const token = tokenStorage.get();
    const payload = token ? decodeJwt(token) : null;

    if (!payload || isExpired(payload) || !hasAdminRole(payload)) {
      tokenStorage.clear();
      throw new Error('Sesja wygasła. Zaloguj się ponownie.');
    }
  },

  async checkError(error: { status?: number }) {
    if (error.status === 401 || error.status === 403) {
      tokenStorage.clear();
      throw new Error('Sesja wygasła lub brak uprawnień.');
    }
  },

  async getIdentity() {
    const token = tokenStorage.get();
    const payload = token ? decodeJwt(token) : null;

    if (!payload) throw new Error('Brak sesji.');

    return {
      id: payload.sub ?? 'unknown',
      fullName: payload.name ?? payload.email ?? 'Administrator',
    };
  },

  async getPermissions() {
    const token = tokenStorage.get();
    const payload = token ? decodeJwt(token) : null;

    return payload ? getRoles(payload) : [];
  },
};
