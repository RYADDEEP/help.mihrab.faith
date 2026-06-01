import { useTranslation } from 'react-i18next'
import PageHeader from '../components/PageHeader'
import Step from '../components/Step'
import RichText from '../components/RichText'
import s04 from '@/assets/help/04_prayer_times_all_six.png'
import s05 from '@/assets/help/05_prayer_times_countdown.png'

export default function PrayerTimes() {
  const { t } = useTranslation()
  return (
    <article>
      <PageHeader titleKey="Help_Prayer_Heading" subKey="Help_Prayer_Sub" />
      <p className="text-[1.0625rem] leading-relaxed text-ink">
        <RichText text={t('Help_Prayer_Intro')} />
      </p>
      <Step text={t('Help_Prayer_Step1')} img={s04} alt={t('Help_Prayer_Heading')} />
      <Step text={t('Help_Prayer_Step2')} img={s05} alt={t('Help_Prayer_Heading')} />
    </article>
  )
}
