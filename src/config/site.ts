/**
 * Single source of truth for studio contacts and public site settings.
 * Do not add contact details that the owner did not provide.
 */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ?? 'https://kuksi-studio-49r8v1.freebuff.site'
).replace(/\/+$/, '');

/**
 * Contact form delivery.
 *
 * Primary channel: FormSubmit (https://formsubmit.co). It needs no account or
 * key: requests go to CONTACTS.email.handle. The owner activates the form once.
 * Optional: Web3Forms (https://web3forms.com) with a public access key for
 * delfinvitamin@gmail.com in VITE_WEB3FORMS_KEY; it is tried first when set.
 *
 * Optional override: VITE_CONTACT_ENDPOINT, a custom URL that accepts POST JSON.
 */
export const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY ?? '').trim();
export const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim();

export const CONTACTS = {
  telegram: {
    label: 'Telegram',
    handle: '@kuksihub',
    url: 'https://t.me/kuksihub',
  },
  email: {
    label: 'Email',
    handle: 'delfinvitamin@gmail.com',
    url: 'mailto:delfinvitamin@gmail.com',
  },
} as const;

export type ContactChannel = keyof typeof CONTACTS;

export const STUDIO_NAME = 'KUKSI STUDIO';
