import { useTranslation } from 'react-i18next'
import { LANGUAGE_ENTRIES } from '@/i18n'

// A plain <select> language picker. Each language shows its own autonym,
// independent of the active UI language. Changing it updates i18next, which
// in turn flips <html dir> for RTL languages (see src/i18n/index.ts).
export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const current = i18n.language?.split('-')[0] || 'en'

  return (
    <label className="inline-flex items-center gap-2 text-sm text-muted">
      <span className="sr-only">{t('Help_Lang_Label')}</span>
      <select
        aria-label={t('Help_Lang_Label')}
        value={LANGUAGE_ENTRIES.some((l) => l.code === current) ? current : 'en'}
        onChange={(e) => i18n.changeLanguage(e.target.value)}
        className="rounded-lg border border-line bg-white px-3 py-1.5 text-ink shadow-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
      >
        {LANGUAGE_ENTRIES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.autonym}
          </option>
        ))}
      </select>
    </label>
  )
}
