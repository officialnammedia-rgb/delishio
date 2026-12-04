/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GA_MEASUREMENT_ID?: string;
  readonly VITE_WEB3FORMS_KEY?: string;
  readonly VITE_FORMSPREE_PARTNER_URL?: string;
  readonly VITE_FORMSPREE_WAITLIST_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
