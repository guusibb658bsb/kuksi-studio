export type Locale = 'ru' | 'kk' | 'en';

export type ServiceId =
  | 'website-development'
  | 'landing-page-development'
  | 'ui-ux-design'
  | 'business-websites'
  | 'website-redesign'
  | 'responsive-web-design'
  | 'digital-solutions'
  | 'website-maintenance';

export type ProjectSlug = 'gymnasium-10' | 'shafran' | 'irbis';

export type ProcessId = 'discovery' | 'planning' | 'design' | 'development' | 'testing' | 'launch';

export type FaqId =
  | 'start'
  | 'timeline'
  | 'pricing'
  | 'payment'
  | 'revisions'
  | 'process'
  | 'mobile'
  | 'redesign'
  | 'support'
  | 'languages';

export type BudgetId = 'not-sure' | 'starter' | 'standard' | 'premium' | 'advice';

export interface ProjectMediaItem {
  src: string;
  fileName: string;
}
