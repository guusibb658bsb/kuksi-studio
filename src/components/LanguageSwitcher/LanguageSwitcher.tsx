import { LOCALE_OPTIONS, useI18n } from '../../i18n/I18nProvider';
import { cn } from '../../utils/cn';
import './LanguageSwitcher.css';

interface LanguageSwitcherProps {
  className?: string;
  /** Stretch to the full width of the mobile menu. */
  block?: boolean;
}

export function LanguageSwitcher({ className, block = false }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      className={cn('lang-switcher', block && 'lang-switcher--block', className)}
      role="group"
      aria-label={t.common.language}
    >
      {LOCALE_OPTIONS.map((option) => {
        const active = option.code === locale;
        return (
          <button
            key={option.code}
            type="button"
            className={cn('lang-switcher__btn', active && 'is-active')}
            onClick={() => setLocale(option.code)}
            aria-pressed={active}
            aria-label={option.name}
            title={option.name}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
