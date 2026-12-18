/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Prefijo opcional de un proxy CORS, p. ej. `https://api.allorigins.win/raw?url=` */
  readonly VITE_CORS_PROXY_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
