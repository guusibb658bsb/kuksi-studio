import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Info,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { ContactCard } from '../../components/ContactCard/ContactCard';
import { FAQ } from '../../components/FAQ/FAQ';
import { PageHeader } from '../../components/PageHeader/PageHeader';
import { Reveal } from '../../components/Reveal/Reveal';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { Seo } from '../../components/Seo/Seo';
import { CONTACTS } from '../../config/site';
import { faqItems } from '../../data/faq';
import { getService, services } from '../../data/services';
import { useI18n } from '../../i18n/I18nProvider';
import type { BudgetId } from '../../types/content';
import { cn } from '../../utils/cn';
import { notifyTelegram, submitContactRequest } from '../../utils/contact';
import './Contact.css';

const CHANNELS = ['telegram', 'email'] as const;
const BUDGETS: BudgetId[] = ['not-sure', 'starter', 'standard', 'premium', 'advice'];
const ALL_FAQ_IDS = faqItems.map((item) => item.id);

type FieldName = 'name' | 'contact' | 'projectType' | 'budget' | 'message';
type FormErrors = Partial<Record<FieldName, string>>;
type FormStatus = 'idle' | 'sending' | 'success' | 'error' | 'unavailable';

interface FormState {
  name: string;
  company: string;
  contact: string;
  projectType: string;
  budget: string;
  message: string;
  website: string;
}

const EMPTY_FORM: FormState = {
  name: '',
  company: '',
  contact: '',
  projectType: '',
  budget: '',
  message: '',
  website: '',
};

export default function Contact() {
  const { t } = useI18n();
  const copy = t.contact;
  const formCopy = copy.form;
  const [searchParams] = useSearchParams();
  const requestedService = getService(searchParams.get('service'));

  const [form, setForm] = useState<FormState>(() => ({
    ...EMPTY_FORM,
    projectType: requestedService?.id ?? '',
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  // When a visitor comes from "Discuss This Service", preselect that service.
  useEffect(() => {
    if (requestedService) {
      setForm((previous) => ({ ...previous, projectType: requestedService.id }));
      setErrors((previous) => ({ ...previous, projectType: undefined }));
    }
  }, [requestedService]);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) next.name = formCopy.name.error;
    if (values.contact.trim().length < 3) next.contact = formCopy.contact.error;
    if (!getService(values.projectType) && values.projectType !== 'other') next.projectType = formCopy.projectType.error;
    if (!BUDGETS.includes(values.budget as BudgetId)) next.budget = formCopy.budget.error;
    if (values.message.trim().length < 10) next.message = formCopy.message.error;
    return next;
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));

    if (name in errors) {
      setErrors((previous) => ({ ...previous, [name]: undefined }));
    }
    if (status === 'error' || status === 'unavailable' || status === 'success') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const formElement = event.currentTarget;
    const nextErrors = validate(form);
    setErrors(nextErrors);

    const firstError = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstError) {
      setStatus('idle');
      const field = formElement.elements.namedItem(firstError);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    setStatus('sending');

    const payload = {
      name: form.name.trim(),
      company: form.company.trim(),
      contact: form.contact.trim(),
      projectType: form.projectType,
      budget: form.budget,
      message: form.message.trim(),
      website: form.website,
    };

    const result = await submitContactRequest(payload);

    if (result.status === 'success') {
      // The Worker already saved the lead and alerted Telegram. Only fallback
      // channels need the extra Telegram alert.
      if (result.channel !== 'worker') {
        void notifyTelegram(payload);
      }
      setStatus('success');
      setErrors({});
      setForm({ ...EMPTY_FORM, projectType: requestedService?.id ?? '' });
      return;
    }

    setStatus(result.status === 'unavailable' ? 'unavailable' : 'error');
  };

  const alertView =
    status === 'success'
      ? { tone: 'success', icon: CheckCircle2, title: copy.status.successTitle, text: copy.status.successText }
      : status === 'unavailable'
        ? { tone: 'warning', icon: Info, title: copy.status.unavailableTitle, text: copy.status.unavailableText }
        : status === 'error'
          ? { tone: 'error', icon: AlertTriangle, title: copy.status.errorTitle, text: copy.status.errorText }
          : status === 'sending'
            ? { tone: 'sending', icon: Loader2, title: copy.status.sendingTitle, text: copy.status.sendingText }
            : null;

  const describedBy = (field: FieldName) => (errors[field] ? `${field}-error` : undefined);

  return (
    <div className="page contact-page">
      <Seo title={t.meta.contact.title} description={t.meta.contact.description} path="/contact" />

      <PageHeader eyebrow={copy.hero.eyebrow} title={copy.hero.title} description={copy.hero.description}>
        <div className="contact-founder">
          <span className="contact-founder__avatar" aria-hidden="true">
            {t.common.founderName.charAt(0)}
          </span>
          <div>
            <span className="contact-founder__label">{copy.hero.founderLabel}</span>
            <strong className="contact-founder__name">{t.common.founderName}</strong>
            <p className="contact-founder__note">{copy.hero.founderNote}</p>
          </div>
        </div>
      </PageHeader>

      {/* ============ DIRECT CHANNELS ============ */}
      <section className="section contact-channels" aria-labelledby="contact-channels-title">
        <div className="container">
          <Reveal>
            <SectionHeading
              id="contact-channels-title"
              eyebrow={t.footer.contacts}
              title={copy.channelsTitle}
              description={copy.channelsText}
            />
          </Reveal>
          <div className="contact-channels__grid">
            {CHANNELS.map((channel, index) => (
              <Reveal key={channel} delay={index * 0.07}>
                <ContactCard channel={channel} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FORM ============ */}
      <section className="section section--alt contact-main" id="contact-form" aria-labelledby="contact-form-title">
        <div className="container contact-main__grid">
          <Reveal className="contact-main__intro">
            <SectionHeading
              id="contact-form-title"
              eyebrow={formCopy.eyebrow}
              title={formCopy.title}
              description={formCopy.description}
            />

            <div className="contact-direct">
              <h3 className="contact-direct__title">{copy.directTitle}</h3>
              <p className="contact-direct__text">{copy.directText}</p>
              <div className="contact-direct__links">
                <a href={CONTACTS.telegram.url} target="_blank" rel="noopener noreferrer">
                  <span className="contact-direct__icon" aria-hidden="true">
                    <Send size={17} strokeWidth={1.8} />
                  </span>
                  <span className="contact-direct__meta">
                    <small>{t.common.channels.telegram}</small>
                    <strong>{CONTACTS.telegram.handle}</strong>
                  </span>
                </a>
                <a href={CONTACTS.email.url}>
                  <span className="contact-direct__icon" aria-hidden="true">
                    <Mail size={17} strokeWidth={1.8} />
                  </span>
                  <span className="contact-direct__meta">
                    <small>{t.common.channels.email}</small>
                    <strong>{CONTACTS.email.handle}</strong>
                  </span>
                </a>
              </div>
            </div>

            <p className="contact-note">
              <Info size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>{copy.note}</span>
            </p>
          </Reveal>

          <Reveal delay={0.1} className="contact-main__form">
            <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label={formCopy.eyebrow}>
              {alertView && (
                <div
                  className={cn('form-alert', `form-alert--${alertView.tone}`)}
                  role={alertView.tone === 'success' || alertView.tone === 'sending' ? 'status' : 'alert'}
                >
                  <alertView.icon
                    size={21}
                    strokeWidth={1.8}
                    className={cn('form-alert__icon', alertView.tone === 'sending' && 'is-spinning')}
                    aria-hidden="true"
                  />
                  <div className="form-alert__body">
                    <strong className="form-alert__title">{alertView.title}</strong>
                    <p className="form-alert__text">{alertView.text}</p>
                    {status === 'unavailable' && (
                      <div className="form-alert__actions">
                        <Button href={CONTACTS.telegram.url} size="sm" variant="primary" icon={Send}>
                          {t.common.buttons.openTelegram}
                        </Button>
                        <Button href={CONTACTS.email.url} size="sm" variant="outline" icon={Mail}>
                          {t.common.buttons.sendEmail}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="contact-form__row">
                <div className="field">
                  <label htmlFor="name" className="field__label">
                    {formCopy.name.label} <span className="field__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder={formCopy.name.placeholder}
                    value={form.name}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={describedBy('name')}
                  />
                  {errors.name && (
                    <p id="name-error" className="field__error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="company" className="field__label">
                    {formCopy.company.label} <span className="field__optional">({formCopy.company.optional})</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder={formCopy.company.placeholder}
                    value={form.company}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-form__row">
                <div className="field">
                  <label htmlFor="contact" className="field__label">
                    {formCopy.contact.label} <span className="field__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    type="text"
                    autoComplete="email"
                    placeholder={formCopy.contact.placeholder}
                    value={form.contact}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={describedBy('contact')}
                  />
                  {errors.contact && (
                    <p id="contact-error" className="field__error">
                      {errors.contact}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="projectType" className="field__label">
                    {formCopy.projectType.label} <span className="field__req" aria-hidden="true">*</span>
                  </label>
                  <div className="field__control">
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      required
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={describedBy('projectType')}
                    >
                      <option value="" disabled>
                        {formCopy.projectType.placeholder}
                      </option>
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {t.services.items[service.id].name}
                        </option>
                      ))}
                      <option value="other">{formCopy.otherType}</option>
                    </select>
                    <ChevronDown size={16} strokeWidth={2} className="field__chevron" aria-hidden="true" />
                  </div>
                  {errors.projectType && (
                    <p id="projectType-error" className="field__error">
                      {errors.projectType}
                    </p>
                  )}
                </div>
              </div>

              <div className="field">
                <label htmlFor="budget" className="field__label">
                  {formCopy.budget.label} <span className="field__req" aria-hidden="true">*</span>
                </label>
                <div className="field__control">
                  <select
                    id="budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    required
                    aria-invalid={Boolean(errors.budget)}
                    aria-describedby={describedBy('budget')}
                  >
                    <option value="" disabled>
                      {formCopy.budget.placeholder}
                    </option>
                    {BUDGETS.map((budget) => (
                      <option key={budget} value={budget}>
                        {formCopy.budget.options[budget]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} strokeWidth={2} className="field__chevron" aria-hidden="true" />
                </div>
                {errors.budget && (
                  <p id="budget-error" className="field__error">
                    {errors.budget}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="message" className="field__label">
                  {formCopy.message.label} <span className="field__req" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder={formCopy.message.placeholder}
                  value={form.message}
                  onChange={handleChange}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={describedBy('message')}
                />
                {errors.message && (
                  <p id="message-error" className="field__error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="contact-form__hp" aria-hidden="true">
                <label htmlFor="website">{formCopy.honeypot}</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-form__foot">
                <p className="contact-form__privacy">{formCopy.privacy}</p>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  icon={status === 'sending' ? Loader2 : Send}
                  disabled={status === 'sending'}
                  fullWidth
                  className={status === 'sending' ? 'is-loading' : undefined}
                >
                  {status === 'sending' ? formCopy.sending : formCopy.submit}
                </Button>
                <div className="contact-form__direct">
                  <span>{formCopy.orTelegram}</span>
                  <a href={CONTACTS.telegram.url} target="_blank" rel="noopener noreferrer">
                    <Send size={15} strokeWidth={1.9} aria-hidden="true" />
                    {CONTACTS.telegram.handle}
                    <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section contact-faq" id="contact-faq" aria-labelledby="contact-faq-title">
        <div className="container contact-faq__grid">
          <Reveal>
            <SectionHeading
              id="contact-faq-title"
              eyebrow={t.faq.eyebrow}
              title={copy.faqTitle}
              description={copy.faqText}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FAQ items={ALL_FAQ_IDS} openFirst />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
