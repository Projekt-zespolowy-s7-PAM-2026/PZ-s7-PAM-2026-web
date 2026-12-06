function required(name: keyof ImportMetaEnv): string {
  const value = import.meta.env[name];

  if (!value) {
    throw new Error(`Brak wymaganej zmiennej środowiskowej: ${name}`);
  }

  return value;
}

export const env = {
  appName: required('VITE_APP_NAME'),
  apiUrl: required('VITE_API_URL'),
  authLoginPath: import.meta.env.VITE_AUTH_LOGIN_PATH ?? '/auth/login',
  adminRoles: (import.meta.env.VITE_ADMIN_ROLES ?? 'ADMIN')
    .split(',')
    .map((role) => role.trim())
    .filter(Boolean),
  mode: import.meta.env.MODE,
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
} as const;
