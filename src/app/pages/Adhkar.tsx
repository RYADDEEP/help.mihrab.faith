import { useTranslation } from 'react-i18next'
import PageHeader from '../components/PageHeader'
import Step from '../components/Step'
import RichText from '../components/RichText'
import s09 from '@/assets/help/09_awrad_morning.png'
import s10 from '@/assets/help/10_awrad_evening.png'

export default function Adhkar() {
  const { t } = useTranslation()
  return (
    <article>
      <PageHeader titleKey="Help_Adhkar_Heading" subKey="Help_Adhkar_Sub" />
      <Step text={t('Help_Adhkar_Step1')} img={s09} alt={t('Help_Adhkar_Heading')} />
      <Step text={t('Help_Adhkar_Step2')} img={s10} alt={t('Help_Adhkar_Heading')} />
      <p className="mt-8 text-[1.0625rem] leading-relaxed text-ink">
        <RichText text={t('Help_Adhkar_Note')} />
      </p>
    </article>
  )
}
