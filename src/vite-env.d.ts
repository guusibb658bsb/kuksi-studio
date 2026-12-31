/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_CONTACT_ENDPOINT?: string;
  readonly VITE_WEB3FORMS_KEY?: string;
  readonly VITE_YM_COUNTER_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
