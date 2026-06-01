import { useTranslation } from 'react-i18next'

// Heading + optional italic subtitle, shared by the six guide pages.
export default function PageHeader({
  titleKey,
  subKey,
}: {
  titleKey: string
  subKey?: string
}) {
  const { t } = useTranslation()
  return (
    <header className="mb-8">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
        {t(titleKey)}
      </h1>
      {subKey && (
        <p className="mt-2 text-lg italic text-muted">{t(subKey)}</p>
      )}
    </header>
  )
}
