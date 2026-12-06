/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_NAME: string;
  readonly VITE_API_URL: string;
  readonly VITE_DEV_SERVER_PORT?: string;
  readonly VITE_AUTH_LOGIN_PATH?: string;
  readonly VITE_ADMIN_ROLES?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
