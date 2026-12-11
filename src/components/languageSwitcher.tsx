import { locales, useI18n } from "../i18n/context";

function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div className="lang-switcher" role="group" aria-label={t.language.label}>
      {locales.map(({ code, label, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          data-locale={code}
          className={locale === code ? "is-active" : undefined}
          aria-pressed={locale === code}
          aria-label={`${name} (${label})`}
          title={name}
          onClick={() => setLocale(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
