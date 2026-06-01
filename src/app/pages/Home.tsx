import { useTranslation } from 'react-i18next'
import RichText from '../components/RichText'
import Ayah from '../components/Ayah'

export default function Home() {
  const { t } = useTranslation()
  return (
    <article>
      <h1 className="text-4xl font-semibold tracking-tight text-ink">
        {t('Help_Home_Heading')}
      </h1>
      <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-ink">
        <p><RichText text={t('Help_Home_P1')} /></p>
        <p><RichText text={t('Help_Home_P2')} /></p>
        <p><RichText text={t('Help_Home_P3')} /></p>
        <p><RichText text={t('Help_Home_P4')} /></p>
      </div>

      <Ayah />

      <p className="text-[1.0625rem] leading-relaxed text-ink">
        <RichText text={t('Help_Home_P5')} />
      </p>
    </article>
  )
}
