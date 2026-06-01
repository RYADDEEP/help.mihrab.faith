import { useTranslation } from 'react-i18next'

// Qur'an 51:55 — the Arabic is BINDING: rendered verbatim and identical in
// every language. It lives here as a constant (never in the locale JSON) so
// it can never be translated or altered. Only the meaning line below is
// localized, drawn from an authentic existing translation per language.
const AYAH_ARABIC = 'وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ'

export default function Ayah() {
  const { t } = useTranslation()
  const meaning = t('Help_Ayah_Meaning')
  const ref = t('Help_Ayah_Ref')

  return (
    <figure className="my-10 border-s-2 border-gold ps-5 sm:ps-6">
      <p dir="rtl" lang="ar" className="ayah-arabic text-ink">
        {AYAH_ARABIC}
      </p>
      <figcaption className="mt-3 text-muted">
        {meaning ? (
          <>
            <span className="italic">“{meaning}”</span>{' '}
            <span className="whitespace-nowrap">— {ref}</span>
          </>
        ) : (
          <span className="whitespace-nowrap">— {ref}</span>
        )}
      </figcaption>
    </figure>
  )
}
