/// <reference types="vite/client" />

declare global {
  interface ImportMetaEnv {
    readonly VITE_GA_ID?: string;
    readonly VITE_SENTRY_DSN?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}
