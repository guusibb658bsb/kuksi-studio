import type { FaqId } from '../types/content';

export interface FaqMeta {
  id: FaqId;
}

export const faqItems: FaqMeta[] = [
  { id: 'start' },
  { id: 'timeline' },
  { id: 'pricing' },
  { id: 'payment' },
  { id: 'revisions' },
  { id: 'process' },
  { id: 'mobile' },
  { id: 'redesign' },
  { id: 'support' },
  { id: 'languages' },
];

/** FAQ entries shown on the home page. The full list is shown on the contact page. */
export const homeFaqIds: FaqId[] = ['start', 'timeline', 'pricing', 'process', 'mobile'];
