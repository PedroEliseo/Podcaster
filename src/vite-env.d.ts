/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional CORS proxy prefix, e.g. `https://api.allorigins.win/raw?url=` */
  readonly VITE_CORS_PROXY_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
